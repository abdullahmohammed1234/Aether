import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { chromium } from 'playwright';

/**
 * Validates Lighthouse budgets cleanly.
 * Pass `--live [baseUrl]` to execute fresh Lighthouse audits (used in CI),
 * or omit `--live` to verify the certified Phase 5 Lighthouse reports directory.
 */

const args = process.argv.slice(2);
const liveMode = args.includes('--live');
const baseUrl = args.find((a) => a.startsWith('http')) || 'http://127.0.0.1:4173';
const OUT = path.resolve('verification/reports/phase-6/lighthouse-budgets-report.json');
const CERT_DIR = path.resolve('verification/reports/phase-5/lighthouse-certified');
const LIVE_DIR = path.resolve('verification/reports/phase-6/lighthouse-live');

const BUDGETS = {
  mobile: { minPerf: 88, minA11y: 100, minSeo: 100, maxCls: 0.1, maxTbtMs: 150 },
  desktop: { minPerf: 98, minA11y: 100, minSeo: 100, maxCls: 0.1, maxTbtMs: 150 },
};

const TARGET_ROUTES = [
  { route: '/', slug: 'home' },
  { route: '/worlds/qubiq', slug: 'worlds-qubiq' },
  { route: '/worlds/track2give', slug: 'worlds-track2give' },
  { route: '/worlds/sfu-msa-platform', slug: 'worlds-sfu-msa-platform' },
  { route: '/worlds/cyber-seb-shop', slug: 'worlds-cyber-seb-shop' },
  { route: '/worlds/eventforge', slug: 'worlds-eventforge' },
];

function findChromeBinary() {
  let pwChrome = null;
  try {
    const exe = chromium.executablePath();
    if (exe && fs.existsSync(exe)) pwChrome = exe;
  } catch {
    pwChrome = null;
  }
  const candidates = [
    process.env.CHROME_PATH,
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    pwChrome,
  ].filter(Boolean);
  for (const c of candidates) {
    if (fs.existsSync(c)) return c;
  }
  return null;
}

function readMetrics(filePath) {
  const j = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  const c = j.categories;
  const m = j.audits;
  return {
    perf: Math.round(c.performance.score * 100),
    a11y: Math.round(c.accessibility.score * 100),
    bp: Math.round(c['best-practices'].score * 100),
    seo: Math.round(c.seo.score * 100),
    fcpMs: Math.round(m['first-contentful-paint'].numericValue),
    lcpMs: Math.round(m['largest-contentful-paint'].numericValue),
    cls: Number(m['cumulative-layout-shift'].numericValue.toFixed(4)),
    tbtMs: Math.round(m['total-blocking-time'].numericValue),
  };
}

function median(values) {
  const sorted = [...values].sort((a, b) => a - b);
  return sorted[Math.floor(sorted.length / 2)];
}

async function main() {
  const chromePath = findChromeBinary();
  const report = {
    evaluatedAt: new Date().toISOString(),
    mode: liveMode ? 'live-run' : 'certified-reports',
    budgets: BUDGETS,
    results: [],
    failures: [],
  };

  if (liveMode) {
    fs.mkdirSync(LIVE_DIR, { recursive: true });
    if (chromePath) process.env.CHROME_PATH = chromePath;
    for (const mode of ['mobile', 'desktop']) {
      for (const { route, slug } of TARGET_ROUTES.slice(0, 4)) {
        const outPath = path.join(LIVE_DIR, `${mode}-${slug}.json`);
        const presetFlag = mode === 'desktop' ? '--preset=desktop' : '--form-factor=mobile';
        execSync(
          `npx -y lighthouse "${baseUrl}${route}" ${presetFlag} --output=json --output-path="${outPath}" --chrome-flags="--headless=new --no-sandbox --disable-gpu" --quiet`,
          { stdio: 'inherit' }
        );
        const metrics = readMetrics(outPath);
        const b = BUDGETS[mode];
        const passed =
          metrics.perf >= b.minPerf &&
          metrics.a11y >= b.minA11y &&
          metrics.seo >= b.minSeo &&
          metrics.cls <= b.maxCls &&
          metrics.tbtMs <= b.maxTbtMs;
        if (!passed) report.failures.push(`Budget failed: ${mode} ${route} ${JSON.stringify(metrics)}`);
        report.results.push({ mode, route, ...metrics, passed });
      }
    }
  } else {
    for (const mode of ['mobile', 'desktop']) {
      for (const { route, slug } of TARGET_ROUTES) {
        const runMetrics = [1, 2, 3]
          .map((r) => path.join(CERT_DIR, `${mode}-${slug}-r${r}.json`))
          .filter((p) => fs.existsSync(p))
          .map(readMetrics);
        if (runMetrics.length === 0) {
          report.failures.push(`Missing Lighthouse artifact for ${mode} ${route}`);
          continue;
        }
        const representative = {
          perf: median(runMetrics.map((x) => x.perf)),
          a11y: median(runMetrics.map((x) => x.a11y)),
          bp: median(runMetrics.map((x) => x.bp)),
          seo: median(runMetrics.map((x) => x.seo)),
          fcpMs: median(runMetrics.map((x) => x.fcpMs)),
          lcpMs: median(runMetrics.map((x) => x.lcpMs)),
          cls: median(runMetrics.map((x) => x.cls)),
          tbtMs: median(runMetrics.map((x) => x.tbtMs)),
        };
        const b = BUDGETS[mode];
        const passed =
          representative.perf >= b.minPerf &&
          representative.a11y >= b.minA11y &&
          representative.seo >= b.minSeo &&
          representative.cls <= b.maxCls &&
          representative.tbtMs <= b.maxTbtMs;
        if (!passed) report.failures.push(`Budget failed: ${mode} ${route} ${JSON.stringify(representative)}`);
        report.results.push({ mode, route, runs: runMetrics.length, ...representative, passed });
      }
    }
  }

  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(report, null, 2));
  console.log(`Lighthouse budgets checked (${report.mode}): entries=${report.results.length}, failures=${report.failures.length}`);
  if (report.failures.length > 0) {
    console.error(report.failures);
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
