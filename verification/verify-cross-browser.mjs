import fs from 'fs';
import path from 'path';
import { chromium, firefox, webkit } from 'playwright';

const BASE = process.argv[2] || 'http://127.0.0.1:4173';
const OUT = path.resolve('verification/reports/phase-6/cross-browser-report.json');
const HEADERS_PATH = path.resolve('public/_headers');

const ROUTES = [
  '/',
  '/worlds',
  '/worlds/sfu-msa-platform',
  '/worlds/track2give',
  '/worlds/qubiq',
  '/worlds/cyber-seb-shop',
  '/worlds/eventforge',
  '/technologies',
  '/career',
  '/command-center',
  '/resume',
  '/contact',
];

function extractCspFromHeaders() {
  if (!fs.existsSync(HEADERS_PATH)) return null;
  const text = fs.readFileSync(HEADERS_PATH, 'utf8');
  const match = text.match(/^\s*Content-Security-Policy:\s*(.+)$/m);
  return match ? match[1].trim() : null;
}

async function testBrowserChannel(label, launchFn) {
  let browser;
  try {
    browser = await launchFn();
  } catch (err) {
    return {
      browser: label,
      available: false,
      reason: err instanceof Error ? err.message : String(err),
    };
  }

  const report = {
    browser: label,
    available: true,
    version: browser.version(),
    mobileRoutes: [],
    desktopSampleRoutes: [],
    directReloads: [],
    commandPalette: null,
    showcase5Projects: null,
    keyboardTabNavigation: null,
    reducedMotion: null,
    qubiqWebgl: null,
    qubiqWebglForcedFallback: null,
    cspEnforcement: null,
    rumTelemetry: null,
    failures: [],
  };

  const isFirefox = label === 'firefox';

  try {
    // 1. Mobile 390x844 across all 12 routes + direct reload + showcase + Qubiq interactive + RUM
    {
      const context = await browser.newContext({
        viewport: { width: 390, height: 844 },
        ...(isFirefox ? {} : { isMobile: true }),
      });
      const page = await context.newPage();

      for (const route of ROUTES) {
        const pageErrors = [];
        const failedLocal = [];
        const onPageError = (err) => pageErrors.push(err.message);
        const onReqFail = (req) => {
          if (req.url().startsWith(BASE)) failedLocal.push(`${req.url()}: ${req.failure()?.errorText}`);
        };
        page.on('pageerror', onPageError);
        page.on('requestfailed', onReqFail);

        await page.goto(`${BASE}${route}`, { waitUntil: 'networkidle', timeout: 60000 });
        await page.evaluate(async () => {
          window.scrollTo(0, document.body.scrollHeight);
          await new Promise((r) => setTimeout(r, 200));
          window.scrollTo(0, 0);
        });
        await page.waitForTimeout(250);

        const check = await page.evaluate(() => {
          const imgs = Array.from(document.querySelectorAll('img'));
          const brokenImgs = imgs
            .filter((img) => img.complete && img.naturalWidth === 0)
            .map((img) => img.getAttribute('src'));
          return {
            h1: document.querySelector('h1')?.textContent?.trim() || null,
            overflowMobile: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
            imgCount: imgs.length,
            brokenImgs,
          };
        });

        page.off('pageerror', onPageError);
        page.off('requestfailed', onReqFail);

        if (!check.h1 || check.overflowMobile || check.brokenImgs.length || pageErrors.length || failedLocal.length) {
          report.failures.push(`${label} mobile ${route} failed checks`);
        }
        report.mobileRoutes.push({ route, ...check, pageErrors, failedLocal });
      }

      // Showcase 5 projects
      await page.goto(`${BASE}/`, { waitUntil: 'networkidle' });
      await page.locator('#live-projects').scrollIntoViewIfNeeded();
      const tabs = [
        'Show SFU MSA Digital Platform',
        'Show Track2Give',
        'Show Qubiq',
        'Show Cyber-Seb Shop',
        'Show EventForge',
      ];
      const switched = [];
      for (const tab of tabs) {
        await page.getByRole('tab', { name: tab }).click();
        await page.waitForTimeout(200);
        const activeId = await page.evaluate(() =>
          document.querySelector('#live-projects article[aria-hidden="false"]')?.getAttribute('data-project-id')
        );
        switched.push(activeId);
      }
      report.showcase5Projects = switched;
      if (switched.join(',') !== 'sfu-msa,track2give,qubiq,cyber-seb,eventforge') {
        report.failures.push(`${label} showcase switch mismatch: ${switched.join(',')}`);
      }

      // RUM local telemetry check (zero beacons configured, vitals present, 0 runtime errors)
      await page.waitForTimeout(200);
      const rum = await page.evaluate(() => window.__aetherTelemetry?.() ?? null);
      report.rumTelemetry = rum
        ? {
            endpointConfigured: rum.endpointConfigured,
            metricNames: [...new Set(rum.metrics.map((m) => m.name))],
            errorCount: rum.errors.length,
            transitionsCount: rum.routeTransitions.length,
          }
        : null;
      if (!rum || rum.endpointConfigured !== false || rum.errors.length !== 0 || rum.metrics.length < 1) {
        report.failures.push(`${label} RUM telemetry verification failed: ${JSON.stringify(report.rumTelemetry)}`);
      }

      // Direct nested route reloads
      for (const r of ['/worlds/qubiq', '/command-center', '/career']) {
        await page.goto(`${BASE}${r}`, { waitUntil: 'networkidle' });
        await page.reload({ waitUntil: 'networkidle' });
        const loadedPath = new URL(page.url()).pathname;
        const h1 = await page.locator('h1').textContent();
        const ok = loadedPath === r && Boolean(h1?.trim());
        report.directReloads.push({ route: r, loadedPath, ok });
        if (!ok) report.failures.push(`${label} reload failed on ${r}`);
      }

      // Qubiq interactive + lazy WebGL canvas (or graceful SVG fallback if engine disables WebGL)
      await page.goto(`${BASE}/worlds/qubiq`, { waitUntil: 'networkidle' });
      await page.getByRole('button', { name: /X · \|1⟩/ }).click();
      await page.waitForTimeout(800);
      const canvasCount = await page.locator('#qubiq-panel-bloch canvas').count();
      const svgFallbackCount = await page.locator('#qubiq-panel-bloch svg[role="img"]').count();
      const qubiqText = await page.locator('#qubiq-panel-bloch').innerText();
      await page.getByRole('tab', { name: /03 · Circuit Builder/ }).click();
      const circuitVisible = await page.locator('#qubiq-panel-circuit').isVisible();
      report.qubiqWebgl = {
        canvasMounted: canvasCount > 0,
        svgFallbackPresent: svgFallbackCount > 0,
        theta180: qubiqText.includes('180°'),
        circuitVisible,
      };
      if ((!canvasCount && !svgFallbackCount) || !report.qubiqWebgl.theta180 || !circuitVisible) {
        report.failures.push(`${label} Qubiq interactive failed: ${JSON.stringify(report.qubiqWebgl)}`);
      }

      await context.close();
    }

    // 2. Desktop 1280x800: breakpoints, Command Palette, keyboard Tab navigation
    {
      const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
      const page = await context.newPage();

      for (const route of ['/', '/worlds', '/worlds/qubiq', '/technologies', '/resume']) {
        await page.goto(`${BASE}${route}`, { waitUntil: 'networkidle' });
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1
        );
        report.desktopSampleRoutes.push({ route, overflowDesktop: overflow });
        if (overflow) report.failures.push(`${label} desktop overflow on ${route}`);
      }

      await page.goto(`${BASE}/`, { waitUntil: 'networkidle' });
      // Keyboard Tab traversal
      const focusedTags = [];
      for (let i = 0; i < 6; i++) {
        await page.keyboard.press('Tab');
        const info = await page.evaluate(() => ({
          tag: document.activeElement?.tagName,
          text: (document.activeElement?.textContent || '').trim().slice(0, 32),
        }));
        focusedTags.push(info);
      }
      const uniqueFocused = new Set(focusedTags.map((x) => `${x.tag}:${x.text}`));
      report.keyboardTabNavigation = { steps: focusedTags.length, uniqueTargets: uniqueFocused.size };
      if (uniqueFocused.size < 4) {
        report.failures.push(`${label} keyboard Tab navigation stalled`);
      }

      // Command Palette via Control+k
      await page.keyboard.press('Control+k');
      await page.waitForTimeout(200);
      const dialogVisible = await page.getByRole('dialog').isVisible();
      await page.locator('input[type="search"]').fill('EventForge');
      await page.waitForTimeout(100);
      await page.keyboard.press('Enter');
      await page.waitForTimeout(350);
      const navigatedTo = new URL(page.url()).pathname;
      report.commandPalette = { dialogVisible, navigatedTo };
      if (!dialogVisible || navigatedTo !== '/worlds/eventforge') {
        report.failures.push(`${label} Command Palette failed: ${JSON.stringify(report.commandPalette)}`);
      }

      await context.close();
    }

    // 3. Reduced motion + forced WebGL failure fallback (SVG Bloch sphere)
    {
      const context = await browser.newContext({
        viewport: { width: 390, height: 844 },
        ...(isFirefox ? {} : { isMobile: true }),
        reducedMotion: 'reduce',
      });
      const page = await context.newPage();
      await page.addInitScript(() => {
        const origGetContext = HTMLCanvasElement.prototype.getContext;
        HTMLCanvasElement.prototype.getContext = function (type, ...args) {
          if (typeof type === 'string' && type.toLowerCase().includes('webgl')) {
            return null;
          }
          return origGetContext.call(this, type, ...args);
        };
      });

      const pageErrors = [];
      page.on('pageerror', (e) => pageErrors.push(e.message));
      await page.goto(`${BASE}/worlds/qubiq`, { waitUntil: 'networkidle' });
      await page.getByRole('button', { name: /X · \|1⟩/ }).click();
      await page.waitForTimeout(600);
      const fallbackInfo = await page.evaluate(() => {
        const svg = document.querySelector('#qubiq-panel-bloch svg[role="img"]');
        const canvas = document.querySelector('#qubiq-panel-bloch canvas');
        return {
          hasFallbackSvg: Boolean(svg),
          svgAria: svg?.getAttribute('aria-label') || null,
          hasWebglCanvas: Boolean(canvas),
          matchesReducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
        };
      });
      report.reducedMotion = fallbackInfo.matchesReducedMotion;
      report.qubiqWebglForcedFallback = { ...fallbackInfo, pageErrors };
      if (!fallbackInfo.hasFallbackSvg || !fallbackInfo.svgAria?.includes('180') || pageErrors.length > 0) {
        report.failures.push(`${label} WebGL fallback/reduced-motion check failed: ${JSON.stringify(report.qubiqWebglForcedFallback)}`);
      }
      await context.close();
    }

    // 4. Runtime strict CSP enforcement check using public/_headers policy
    {
      const csp = extractCspFromHeaders();
      const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
      const page = await context.newPage();
      const cspViolations = [];
      await page.route('**/*', async (route) => {
        const url = route.request().url();
        if (!url.startsWith(BASE)) {
          return route.continue();
        }
        const response = await route.fetch();
        const headers = { ...response.headers() };
        if (csp && headers['content-type']?.includes('text/html')) {
          headers['content-security-policy'] = csp;
        }
        await route.fulfill({ response, headers });
      });

      await page.addInitScript(() => {
        window.__cspViolations = [];
        document.addEventListener('securitypolicyviolation', (e) => {
          window.__cspViolations.push({
            violatedDirective: e.violatedDirective,
            effectiveDirective: e.effectiveDirective,
            blockedURI: e.blockedURI,
            sourceFile: e.sourceFile,
          });
        });
      });

      await page.goto(`${BASE}/`, { waitUntil: 'networkidle' });
      await page.keyboard.press('Control+k');
      await page.waitForTimeout(200);
      await page.keyboard.press('Escape');
      await page.goto(`${BASE}/worlds/qubiq`, { waitUntil: 'networkidle' });
      await page.waitForTimeout(600);
      const violations = await page.evaluate(() => window.__cspViolations || []);
      cspViolations.push(...violations);
      const fontsCssMedia = await page.evaluate(
        () => document.getElementById('aether-fonts-css')?.getAttribute('media') || null
      );

      report.cspEnforcement = {
        policyPresent: Boolean(csp),
        policy: csp,
        fontsCssActivated: fontsCssMedia === 'all',
        violationCount: cspViolations.length,
        violations: cspViolations,
      };
      if (!csp || cspViolations.length > 0 || fontsCssMedia !== 'all') {
        report.failures.push(`${label} strict CSP check failed: ${JSON.stringify(report.cspEnforcement)}`);
      }
      await context.close();
    }
  } finally {
    await browser.close();
  }

  return report;
}

async function main() {
  const results = [];
  results.push(await testBrowserChannel('chromium-chrome', () => chromium.launch({ channel: 'chrome', headless: true })));
  results.push(await testBrowserChannel('chromium-msedge', () => chromium.launch({ channel: 'msedge', headless: true })));
  results.push(await testBrowserChannel('chromium-playwright', () => chromium.launch({ headless: true })));
  results.push(await testBrowserChannel('firefox', () => firefox.launch({ headless: true })));
  results.push(await testBrowserChannel('webkit', () => webkit.launch({ headless: true })));

  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify({ testedAt: new Date().toISOString(), results }, null, 2));

  for (const r of results) {
    console.log(
      `${r.browser}: available=${r.available}${r.version ? ` v=${r.version}` : ''}${
        r.failures ? ` failures=${r.failures.length}` : ''
      }`
    );
    if (r.failures?.length) console.error(r.failures);
  }
  const availableFailed = results.some((r) => r.available && r.failures?.length > 0);
  if (availableFailed) process.exitCode = 1;
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
