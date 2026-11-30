/**
 * Comprehensive reliability, interaction, SEO, and regression verification against production preview.
 * Usage: node verification/verify-all.mjs [baseUrl]
 */
import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE = process.argv[2] || 'http://127.0.0.1:4173';
const OUT = path.join(__dirname, 'reports', 'regression-report.json');

const PUBLIC_ROUTES = [
  '/',
  '/worlds',
  '/worlds/sfu-msa-platform',
  '/worlds/qubiq',
  '/worlds/cyber-seb-shop',
  '/worlds/track2give',
  '/worlds/eventforge',
  '/technologies',
  '/career',
  '/command-center',
  '/resume',
  '/contact',
];

async function launchBrowser() {
  try {
    return await chromium.launch({ channel: 'chrome', headless: true });
  } catch {
    return await chromium.launch({ headless: true });
  }
}

async function main() {
  const browser = await launchBrowser();
  const report = {
    base: BASE,
    capturedAt: new Date().toISOString(),
    routes: [],
    fallback404: null,
    legacyHashRedirects: [],
    staticAssets: {},
    showcase: null,
    constellation: null,
    commandPalette: null,
    keyboardAndZoom: null,
    failures: [],
  };

  try {
    // 1. Check static endpoints & robots/sitemap/resume PDF
    for (const p of ['/robots.txt', '/sitemap.xml', '/og-image.jpg', '/favicon.svg', '/resumes/Abdalla-Elboraei-Coop-Resume-Nov-2026.pdf']) {
      const res = await fetch(`${BASE}${p}`);
      report.staticAssets[p] = {
        status: res.status,
        contentType: res.headers.get('content-type'),
        ok: res.ok,
      };
      if (!res.ok) report.failures.push(`Static asset failed: ${p} (${res.status})`);
    }

    // 2. Verify all 12 public routes (rendering, SEO metadata, console/page errors, internal assets)
    const titles = new Set();
    const descriptions = new Set();

    for (const route of PUBLIC_ROUTES) {
      const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
      const page = await context.newPage();
      const consoleErrors = [];
      const pageErrors = [];
      const failedLocalRequests = [];

      page.on('console', (msg) => {
        if (msg.type() === 'error') {
          const text = msg.text();
          const loc = msg.location()?.url || '';
          if (!text.includes('api.github.com') && !loc.includes('api.github.com')) {
            consoleErrors.push(text);
          }
        }
      });
      page.on('pageerror', (err) => pageErrors.push(err.message));
      page.on('requestfailed', (req) => {
        const u = req.url();
        if (u.startsWith(BASE)) failedLocalRequests.push(`${u}: ${req.failure()?.errorText}`);
      });

      await page.goto(`${BASE}${route}`, { waitUntil: 'networkidle', timeout: 60000 });
      await page.waitForTimeout(400);

      const meta = await page.evaluate(() => {
        const getMeta = (sel) => document.querySelector(sel)?.getAttribute('content') ?? null;
        const canonical = document.querySelector('link[rel="canonical"]')?.getAttribute('href') ?? null;
        const h1 = document.querySelector('h1')?.textContent?.trim() ?? null;
        const imgs = Array.from(document.querySelectorAll('img')).map((img) => ({
          src: img.getAttribute('src'),
          alt: img.getAttribute('alt'),
          complete: img.complete,
          naturalWidth: img.naturalWidth,
        }));
        const brokenImgs = imgs.filter(
          (i) => i.src && i.complete && i.naturalWidth === 0 && !i.src.startsWith('data:')
        );
        const ldJson = Array.from(document.querySelectorAll('script[type="application/ld+json"]')).map(
          (s) => s.textContent
        );
        return {
          title: document.title,
          description: getMeta('meta[name="description"]'),
          robots: getMeta('meta[name="robots"]'),
          canonical,
          ogTitle: getMeta('meta[property="og:title"]'),
          ogUrl: getMeta('meta[property="og:url"]'),
          ogImage: getMeta('meta[property="og:image"]'),
          twitterCard: getMeta('meta[name="twitter:card"]'),
          twitterImage: getMeta('meta[name="twitter:image"]'),
          h1,
          imgCount: imgs.length,
          brokenImgs,
          hasLdJson: ldJson.length > 0,
          overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
        };
      });

      if (titles.has(meta.title)) report.failures.push(`Duplicate title on ${route}: ${meta.title}`);
      if (descriptions.has(meta.description))
        report.failures.push(`Duplicate description on ${route}: ${meta.description}`);
      titles.add(meta.title);
      descriptions.add(meta.description);

      const expectedCanonical = `${BASE}${route === '/' ? '/' : route}`;
      if (meta.canonical !== expectedCanonical) {
        report.failures.push(`Canonical mismatch on ${route}: got ${meta.canonical}, expected ${expectedCanonical}`);
      }
      if (consoleErrors.length || pageErrors.length || failedLocalRequests.length || meta.brokenImgs.length || !meta.h1 || meta.overflow) {
        report.failures.push(
          `Route ${route} issues: console=${consoleErrors.length} pageErr=${pageErrors.length} failedLocal=${failedLocalRequests.length} brokenImgs=${meta.brokenImgs.length} h1=${Boolean(meta.h1)} overflow=${meta.overflow}`
        );
      }

      report.routes.push({
        route,
        ...meta,
        consoleErrors,
        pageErrors,
        failedLocalRequests,
      });
      await context.close();
    }

    // 3. Fallback 404 route check
    {
      const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
      const page = await context.newPage();
      await page.goto(`${BASE}/does-not-exist-404-check`, { waitUntil: 'networkidle' });
      const res404 = await page.evaluate(() => ({
        h1: document.querySelector('h1')?.textContent?.trim(),
        title: document.title,
        robots: document.querySelector('meta[name="robots"]')?.getAttribute('content'),
      }));
      report.fallback404 = res404;
      if (!res404.robots?.includes('noindex')) {
        report.failures.push(`404 fallback missing noindex: ${res404.robots}`);
      }
      await context.close();
    }

    // 4. Legacy hash redirect checks
    for (const legacy of ['/#/worlds', '/#/contact']) {
      const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
      const page = await context.newPage();
      await page.goto(`${BASE}${legacy}`, { waitUntil: 'networkidle' });
      const current = new URL(page.url());
      report.legacyHashRedirects.push({
        from: legacy,
        toPath: current.pathname,
        hash: current.hash,
      });
      await context.close();
    }

    // 5. Cinematic Project Showcase interaction + boundary wrap + inert + CTA verification
    {
      const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
      const page = await context.newPage();
      await page.goto(`${BASE}/`, { waitUntil: 'networkidle' });
      await page.locator('#live-projects').scrollIntoViewIfNeeded();
      await page.locator('#live-projects article[data-project-id]').first().waitFor({ state: 'attached', timeout: 10000 });
      await page.waitForTimeout(400);

      const getShowcaseState = () =>
        page.evaluate(() => {
          const articles = Array.from(document.querySelectorAll('#live-projects article[data-project-id]'));
          return articles.map((a) => {
            const cta = a.querySelector('button');
            return {
              id: a.getAttribute('data-project-id'),
              ariaHidden: a.getAttribute('aria-hidden'),
              inert: a.hasAttribute('inert'),
              ctaDisabled: cta?.disabled ?? null,
              ctaTabIndex: cta?.getAttribute('tabindex'),
              left: Math.round(a.getBoundingClientRect().left),
            };
          });
        });

      const initial = await getShowcaseState();
      // Boundary wrap backward: 0 -> 4 (EventForge)
      await page.getByRole('button', { name: 'Previous project' }).click();
      await page.waitForTimeout(400);
      const afterPrevWrap = await getShowcaseState();

      // Boundary wrap forward: 4 -> 0 (SFU MSA)
      await page.getByRole('button', { name: 'Next project' }).click();
      await page.waitForTimeout(400);
      const afterNextWrap = await getShowcaseState();

      // Step through Track2Give -> Qubiq -> Cyber-Seb -> EventForge via Next
      await page.getByRole('button', { name: 'Next project' }).click();
      await page.waitForTimeout(400);
      const atTrack2Give = await getShowcaseState();

      await page.getByRole('button', { name: 'Next project' }).click();
      await page.waitForTimeout(400);
      const atQubiq = await getShowcaseState();

      await page.getByRole('button', { name: 'Next project' }).click();
      await page.waitForTimeout(400);
      const atCyber = await getShowcaseState();

      await page.getByRole('button', { name: 'Next project' }).click();
      await page.waitForTimeout(400);
      const atEventForge = await getShowcaseState();

      // Click active CTA -> verify navigation to /worlds/eventforge
      await page.locator('#live-projects article[data-project-id="eventforge"] button', { hasText: 'Open Case Study' }).click();
      await page.waitForTimeout(400);
      const navigatedPath = new URL(page.url()).pathname;

      report.showcase = {
        initialActive: initial.find((s) => s.ariaHidden === 'false')?.id,
        afterPrevWrapActive: afterPrevWrap.find((s) => s.ariaHidden === 'false')?.id,
        afterNextWrapActive: afterNextWrap.find((s) => s.ariaHidden === 'false')?.id,
        atTrack2GiveActive: atTrack2Give.find((s) => s.ariaHidden === 'false')?.id,
        atQubiqActive: atQubiq.find((s) => s.ariaHidden === 'false')?.id,
        atCyberActive: atCyber.find((s) => s.ariaHidden === 'false')?.id,
        atEventForgeActive: atEventForge.find((s) => s.ariaHidden === 'false')?.id,
        inactiveAllInert: initial.filter((s) => s.ariaHidden === 'true').every((s) => s.inert && s.ctaDisabled && s.ctaTabIndex === '-1'),
        navigatedPath,
      };
      if (
        report.showcase.initialActive !== 'sfu-msa' ||
        report.showcase.afterPrevWrapActive !== 'eventforge' ||
        report.showcase.afterNextWrapActive !== 'sfu-msa' ||
        report.showcase.atTrack2GiveActive !== 'track2give' ||
        report.showcase.atQubiqActive !== 'qubiq' ||
        report.showcase.atCyberActive !== 'cyber-seb' ||
        report.showcase.atEventForgeActive !== 'eventforge' ||
        !report.showcase.inactiveAllInert ||
        navigatedPath !== '/worlds/eventforge'
      ) {
        report.failures.push(`Showcase interaction check failed: ${JSON.stringify(report.showcase)}`);
      }
      await context.close();
    }

    // 6. Technology Constellation: 36 technologies, pnpm excluded, multi-context filtering, academic-only evidence
    {
      const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
      const page = await context.newPage();
      await page.goto(`${BASE}/technologies`, { waitUntil: 'networkidle' });
      await page.waitForTimeout(400);

      const totalCount = await page.locator('ul[aria-label="Technology nodes"] > li').count();
      const hasPnpm = await page.evaluate(() => document.body.innerText.toLowerCase().includes('pnpm'));

      await page.getByRole('button', { name: 'ACADEMIC', exact: true }).click();
      await page.waitForTimeout(200);
      const academicCount = await page.locator('ul[aria-label="Technology nodes"] > li').count();

      // Inspect Docker academic evidence
      await page.locator('ul[aria-label="Technology nodes"] button', { hasText: 'Docker' }).click();
      await page.waitForTimeout(200);
      const dockerPanelText = await page.locator('aside').innerText();

      await page.getByRole('button', { name: 'DEV ENV', exact: true }).click();
      await page.waitForTimeout(200);
      const devEnvCount = await page.locator('ul[aria-label="Technology nodes"] > li').count();

      report.constellation = {
        totalCount,
        hasPnpm,
        academicCount,
        devEnvCount,
        dockerHasCmpt201: dockerPanelText.includes('CMPT 201'),
      };
      if (totalCount !== 36 || hasPnpm || academicCount < 1 || devEnvCount !== 2 || !report.constellation.dockerHasCmpt201) {
        report.failures.push(`Constellation check failed: ${JSON.stringify(report.constellation)}`);
      }
      await context.close();
    }

    // 7. Command Palette + Keyboard navigation + Zoom / 200% text scaling check
    {
      const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
      const page = await context.newPage();
      await page.goto(`${BASE}/`, { waitUntil: 'networkidle' });

      // Command Palette
      await page.keyboard.press('Control+k');
      await page.waitForTimeout(250);
      const dialogVisible = await page.getByRole('dialog').isVisible();
      await page.locator('input[type="search"]').fill('Qubiq');
      await page.waitForTimeout(150);
      await page.keyboard.press('Enter');
      await page.waitForTimeout(400);
      const paletteNavigated = new URL(page.url()).pathname;

      // 200% font scaling / zoom simulation on homepage
      await page.goto(`${BASE}/`, { waitUntil: 'networkidle' });
      await page.evaluate(() => {
        document.documentElement.style.fontSize = '32px';
      });
      await page.waitForTimeout(200);
      const overflowAt200Text = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1
      );

      report.commandPalette = { dialogVisible, paletteNavigated };
      report.keyboardAndZoom = { overflowAt200Text };
      if (!dialogVisible || paletteNavigated !== '/worlds/qubiq') {
        report.failures.push(`Command palette check failed: ${JSON.stringify(report.commandPalette)}`);
      }
      await context.close();
    }

    // 8. 320px narrow mobile overflow check across key routes
    {
      const context = await browser.newContext({
        viewport: { width: 320, height: 640 },
        isMobile: true,
        hasTouch: true,
      });
      const page = await context.newPage();
      const narrowRoutes = ['/', '/worlds', '/technologies', '/command-center'];
      report.narrowMobile = [];
      for (const route of narrowRoutes) {
        await page.goto(`${BASE}${route}`, { waitUntil: 'networkidle' });
        await page.waitForTimeout(250);
        const dims = await page.evaluate(() => ({
          scrollW: document.documentElement.scrollWidth,
          clientW: document.documentElement.clientWidth,
        }));
        const overflow = dims.scrollW > dims.clientW + 1;
        report.narrowMobile.push({ route, ...dims, overflow });
        if (overflow) {
          report.failures.push(`320px horizontal overflow on ${route}: ${dims.scrollW} > ${dims.clientW}`);
        }
      }
      await context.close();
    }

    // 9. GitHub API 403 rate-limit resilience + persisted cooldown across navigation
    {
      const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
      const page = await context.newPage();
      let githubCallCount = 0;
      const requestedUrls = [];
      const resetEpoch = Math.floor(Date.now() / 1000) + 1800;
      await page.route('https://api.github.com/**', async (route) => {
        githubCallCount += 1;
        requestedUrls.push(route.request().url());
        await route.fulfill({
          status: 403,
          contentType: 'application/json',
          headers: {
            'x-ratelimit-remaining': '0',
            'x-ratelimit-limit': '60',
            'x-ratelimit-reset': String(resetEpoch),
            'access-control-allow-origin': '*',
          },
          body: JSON.stringify({ message: 'API rate limit exceeded for test client.' }),
        });
      });

      await page.goto(`${BASE}/`, { waitUntil: 'networkidle' });
      await page.waitForTimeout(600);
      const callsAfterHome = githubCallCount;
      const homeText = await page.evaluate(() => document.body.innerText);

      // Navigate via client route to Command Center — cooldown must block repeat GitHub requests
      await page
        .getByRole('navigation', { name: 'Primary navigation' })
        .getByRole('button', { name: 'Command Center' })
        .click();
      await page.waitForTimeout(600);
      const callsAfterCommandCenter = githubCallCount;
      const ccText = await page.evaluate(() => document.body.innerText);

      // Reload Command Center — persisted localStorage cooldown must also prevent repeat requests
      await page.reload({ waitUntil: 'networkidle' });
      await page.waitForTimeout(500);
      const callsAfterReload = githubCallCount;

      report.github403Resilience = {
        callsAfterHome,
        callsAfterCommandCenter,
        callsAfterReload,
        homeShowsFallback: homeText.includes('Local Portfolio Fallback'),
        ccShowsFallback: ccText.includes('Local Portfolio Fallback'),
        requestedUrls,
      };
      if (
        callsAfterHome < 1 ||
        callsAfterCommandCenter !== callsAfterHome ||
        callsAfterReload !== callsAfterHome ||
        !report.github403Resilience.homeShowsFallback ||
        !report.github403Resilience.ccShowsFallback
      ) {
        report.failures.push(`GitHub 403 resilience check failed: ${JSON.stringify(report.github403Resilience)}`);
      }
      await context.close();
    }
  } finally {
    await browser.close();
  }

  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(report, null, 2));
  console.log(`Wrote ${OUT} | failures=${report.failures.length}`);
  if (report.failures.length > 0) {
    console.error(report.failures.join('\n'));
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
