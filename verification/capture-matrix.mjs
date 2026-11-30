/**
 * Production verification: responsive screenshot matrix + hard-nav LCP.
 * Usage: node verification/capture-matrix.mjs [baseUrl]
 */
import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE = process.argv[2] || 'http://127.0.0.1:4173';
const OUT = path.join(__dirname, 'screenshots');
const REPORT = path.join(__dirname, 'reports');

fs.mkdirSync(OUT, { recursive: true });
fs.mkdirSync(REPORT, { recursive: true });

const VIEWPORTS = [
  { name: '320', width: 320, height: 640, mobile: true },
  { name: '375', width: 375, height: 812, mobile: true },
  { name: '390', width: 390, height: 844, mobile: true },
  { name: '430', width: 430, height: 932, mobile: true },
  { name: '768', width: 768, height: 1024, mobile: true },
  { name: '1024', width: 1024, height: 768, mobile: false },
  { name: '1280', width: 1280, height: 800, mobile: false },
  { name: '1440', width: 1440, height: 900, mobile: false },
];

const PROJECTS = [
  { key: 'msa', label: 'SFU MSA', tab: 'Show SFU MSA Digital Platform' },
  { key: 'track2give', label: 'Track2Give', tab: 'Show Track2Give' },
  { key: 'qubiq', label: 'Qubiq', tab: 'Show Qubiq' },
  { key: 'cyber', label: 'Cyber-Seb', tab: 'Show Cyber-Seb Shop' },
  { key: 'eventforge', label: 'EventForge', tab: 'Show EventForge' },
];

async function waitSettled(page) {
  await page.waitForLoadState('networkidle').catch(() => { });
  await page.evaluate(async () => {
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }
    const imgs = Array.from(document.querySelectorAll('img'));
    await Promise.all(
      imgs
        .filter((img) => img.loading !== 'lazy' || img.getBoundingClientRect().top < window.innerHeight * 2)
        .map((img) =>
          img.complete
            ? Promise.resolve()
            : new Promise((resolve) => {
              img.addEventListener('load', resolve, { once: true });
              img.addEventListener('error', resolve, { once: true });
              setTimeout(resolve, 3000);
            })
        )
    );
  });
  await page.waitForTimeout(600);
}

async function launchBrowser() {
  try {
    return await chromium.launch({ channel: 'chrome', headless: true });
  } catch {
    return await chromium.launch({ headless: true });
  }
}

async function measureLcp(page, url) {
  // Hard navigation with early PerformanceObserver injection.
  await page.addInitScript(() => {
    window.__aetherLcp = { value: null, element: null, size: null, entries: [] };
    try {
      const po = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          window.__aetherLcp.value = entry.startTime;
          window.__aetherLcp.size = entry.size;
          window.__aetherLcp.element = entry.element
            ? `${entry.element.tagName}${entry.element.id ? '#' + entry.element.id : ''}.${(entry.element.className || '').toString().slice(0, 60)}`
            : entry.url || null;
          window.__aetherLcp.entries.push({
            startTime: entry.startTime,
            size: entry.size,
            url: entry.url || null,
            tag: entry.element?.tagName || null,
          });
        }
      });
      po.observe({ type: 'largest-contentful-paint', buffered: true });
    } catch (e) {
      window.__aetherLcp.error = String(e);
    }
  });

  await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(2500);
  // Flush LCP by interacting lightly (LCP finalizes on user input in some browsers).
  await page.evaluate(() => {
    document.body.click();
    performance.mark('aether-lcp-probe');
  });
  await page.waitForTimeout(500);
  return page.evaluate(() => {
    const nav = performance.getEntriesByType('navigation')[0];
    const paints = performance.getEntriesByType('paint').map((p) => ({
      name: p.name,
      startTime: p.startTime,
    }));
    const cls = performance
      .getEntriesByType('layout-shift')
      .filter((e) => !e.hadRecentInput)
      .reduce((s, e) => s + e.value, 0);
    return {
      lcp: window.__aetherLcp,
      paints,
      cls,
      nav: nav
        ? {
          domContentLoaded: nav.domContentLoadedEventEnd,
          loadEvent: nav.loadEventEnd,
          transferSize: nav.transferSize,
        }
        : null,
      title: document.title,
    };
  });
}

async function captureShowcase(page, viewport, project) {
  await page.goto(`${BASE}/`, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await waitSettled(page);
  await page.locator('#live-projects').scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  await page.getByRole('tab', { name: project.tab }).click();
  await page.waitForTimeout(500);
  // Ensure active slide is aligned.
  await page.locator('#live-projects').scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);

  const file = path.join(OUT, `showcase-${viewport.name}-${project.key}.png`);
  const section = page.locator('#live-projects');
  await section.screenshot({ path: file });
  const overflow = await page.evaluate(() => {
    const el = document.documentElement;
    return {
      overflow: el.scrollWidth > el.clientWidth + 1,
      scrollW: el.scrollWidth,
      clientW: el.clientWidth,
      selected: document.querySelector('[role=tab][aria-selected="true"]')?.getAttribute('aria-label'),
      activeLeft: Math.round(
        document.querySelector('article[aria-hidden="false"], article[data-project-id]:not([aria-hidden="true"])')
          ?.getBoundingClientRect().left ?? -1
      ),
    };
  });
  // Prefer data-project aligned left measurement
  const align = await page.evaluate((keyMap) => {
    const id = keyMap;
    const a = document.querySelector(`article[data-project-id="${id}"]`);
    return a ? Math.round(a.getBoundingClientRect().left) : null;
  }, project.key === 'msa' ? 'sfu-msa' : project.key === 'cyber' ? 'cyber-seb' : project.key);

  const box = await section.boundingBox();
  return {
    file: path.relative(path.join(__dirname, '..'), file),
    exists: fs.existsSync(file),
    bytes: fs.statSync(file).size,
    viewportWidth: viewport.width,
    viewportHeight: viewport.height,
    captureWidth: box ? Math.round(box.width) : null,
    captureHeight: box ? Math.round(box.height) : null,
    overflow: overflow.overflow,
    scrollW: overflow.scrollW,
    clientW: overflow.clientW,
    selected: overflow.selected,
    activeLeft: align,
    aligned: align != null && Math.abs(align) <= 4,
  };
}

async function captureHomepage(page, viewport) {
  await page.goto(`${BASE}/`, { waitUntil: 'networkidle', timeout: 60000 });
  await waitSettled(page);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(300);
  const file = path.join(OUT, `homepage-${viewport.name}.png`);
  await page.screenshot({ path: file, fullPage: false });
  return {
    file: path.relative(path.join(__dirname, '..'), file),
    exists: fs.existsSync(file),
    bytes: fs.statSync(file).size,
  };
}

async function main() {
  const browser = await launchBrowser();
  const index = {
    base: BASE,
    capturedAt: new Date().toISOString(),
    homepage: [],
    showcase: [],
    lcp: [],
  };

  try {
    for (const vp of VIEWPORTS) {
      const context = await browser.newContext({
        viewport: { width: vp.width, height: vp.height },
        deviceScaleFactor: 1,
        isMobile: vp.mobile,
        hasTouch: vp.mobile,
        reducedMotion: 'reduce',
      });
      const page = await context.newPage();

      const home = await captureHomepage(page, vp);
      index.homepage.push({ viewport: vp.name, ...home });
      console.log(`homepage ${vp.name}: ${home.file} (${home.bytes}b)`);

      for (const project of PROJECTS) {
        const shot = await captureShowcase(page, vp, project);
        index.showcase.push({
          viewport: vp.name,
          project: project.key,
          label: project.label,
          ...shot,
        });
        console.log(
          `showcase ${vp.name}/${project.key}: aligned=${shot.aligned} overflow=${shot.overflow} ${shot.file}`
        );
      }

      await context.close();
    }

    // Mobile /worlds visual verification capture (390x844)
    {
      const context = await browser.newContext({
        viewport: { width: 390, height: 844 },
        deviceScaleFactor: 1,
        isMobile: true,
        hasTouch: true,
        reducedMotion: 'reduce',
      });
      const page = await context.newPage();
      await page.goto(`${BASE}/worlds`, { waitUntil: 'networkidle', timeout: 60000 });
      await waitSettled(page);
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(300);
      const worldsFile = path.join(OUT, 'worlds-390.png');
      await page.screenshot({ path: worldsFile, fullPage: true });
      const worldsOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1
      );
      index.worldsMobile = {
        file: path.relative(path.join(__dirname, '..'), worldsFile),
        exists: fs.existsSync(worldsFile),
        bytes: fs.statSync(worldsFile).size,
        overflow: worldsOverflow,
      };
      console.log(`worlds 390: overflow=${worldsOverflow} ${index.worldsMobile.file}`);
      await context.close();
    }

    // LCP hard navigations (desktop + mobile), 3 runs each on homepage
    for (const vp of [
      { name: 'mobile', width: 390, height: 844, mobile: true },
      { name: 'desktop', width: 1440, height: 900, mobile: false },
    ]) {
      const runs = [];
      for (let i = 0; i < 3; i++) {
        const context = await browser.newContext({
          viewport: { width: vp.width, height: vp.height },
          deviceScaleFactor: 1,
          isMobile: vp.mobile,
        });
        const page = await context.newPage();
        const metrics = await measureLcp(page, `${BASE}/`);
        runs.push(metrics);
        console.log(
          `LCP ${vp.name} run${i + 1}: ${metrics.lcp?.value?.toFixed?.(1) ?? metrics.lcp?.value}ms element=${metrics.lcp?.element}`
        );
        await context.close();
      }
      const values = runs.map((r) => r.lcp?.value).filter((v) => typeof v === 'number');
      index.lcp.push({
        viewport: vp.name,
        runs: runs.map((r) => ({
          lcpMs: r.lcp?.value ?? null,
          element: r.lcp?.element ?? null,
          size: r.lcp?.size ?? null,
          fcp: r.paints.find((p) => p.name === 'first-contentful-paint')?.startTime ?? null,
          cls: r.cls,
        })),
        medianLcpMs:
          values.length > 0
            ? [...values].sort((a, b) => a - b)[Math.floor(values.length / 2)]
            : null,
      });
    }

    // Case-study hard-nav LCP (single run desktop)
    const caseRoutes = [
      '/worlds/sfu-msa-platform',
      '/worlds/track2give',
      '/worlds/qubiq',
      '/worlds/cyber-seb-shop',
      '/worlds/eventforge',
    ];
    for (const route of caseRoutes) {
      const context = await browser.newContext({
        viewport: { width: 1440, height: 900 },
      });
      const page = await context.newPage();
      const metrics = await measureLcp(page, `${BASE}${route}`);
      index.lcp.push({
        viewport: 'desktop',
        route,
        runs: [
          {
            lcpMs: metrics.lcp?.value ?? null,
            element: metrics.lcp?.element ?? null,
            size: metrics.lcp?.size ?? null,
            fcp: metrics.paints.find((p) => p.name === 'first-contentful-paint')?.startTime ?? null,
            cls: metrics.cls,
            title: metrics.title,
          },
        ],
        medianLcpMs: metrics.lcp?.value ?? null,
      });
      console.log(`LCP case ${route}: ${metrics.lcp?.value}ms`);
      await context.close();
    }
  } finally {
    await browser.close();
  }

  const reportPath = path.join(REPORT, 'screenshot-matrix.json');
  fs.writeFileSync(reportPath, JSON.stringify(index, null, 2));
  console.log(`\nWrote ${reportPath}`);
  const expectedShowcase = VIEWPORTS.length * PROJECTS.length;
  console.log(
    `Showcase shots: ${index.showcase.filter((s) => s.exists).length}/${expectedShowcase} | Homepage: ${index.homepage.filter((h) => h.exists).length}/${VIEWPORTS.length}`
  );
  console.log(
    `Aligned: ${index.showcase.filter((s) => s.aligned).length}/${expectedShowcase} | Overflow: ${index.showcase.filter((s) => s.overflow).length}`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
