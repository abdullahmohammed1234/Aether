/**
 * axe-core accessibility audit against production preview.
 * Usage: node verification/run-axe.mjs [baseUrl]
 */
import { chromium } from 'playwright';
import { AxeBuilder } from '@axe-core/playwright';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE = process.argv[2] || 'http://127.0.0.1:4173';
const OUT = path.join(__dirname, 'reports', 'axe-report.json');

const ROUTES = [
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
  '/nonexistent-fallback-check',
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
  const results = [];

  try {
    for (const route of ROUTES) {
      const context = await browser.newContext({
        viewport: { width: 1440, height: 900 },
        reducedMotion: 'reduce',
      });
      const page = await context.newPage();
      await page.goto(`${BASE}${route}`, { waitUntil: 'networkidle', timeout: 60000 });
      await page.waitForTimeout(800);

      // Homepage: also open showcase interactions for richer a11y tree
      if (route === '/') {
        await page.locator('#live-projects').scrollIntoViewIfNeeded().catch(() => {});
        await page.waitForTimeout(400);
      }

      const axe = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();

      const summary = {
        route,
        url: `${BASE}${route}`,
        violations: axe.violations.map((v) => ({
          id: v.id,
          impact: v.impact,
          description: v.description,
          help: v.help,
          helpUrl: v.helpUrl,
          nodes: v.nodes.map((n) => ({
            target: n.target,
            html: n.html?.slice(0, 200),
            failureSummary: n.failureSummary,
          })),
        })),
        incomplete: axe.incomplete.map((v) => ({
          id: v.id,
          impact: v.impact,
          description: v.description,
          nodes: v.nodes.length,
        })),
        passes: axe.passes.length,
        counts: {
          critical: axe.violations.filter((v) => v.impact === 'critical').length,
          serious: axe.violations.filter((v) => v.impact === 'serious').length,
          moderate: axe.violations.filter((v) => v.impact === 'moderate').length,
          minor: axe.violations.filter((v) => v.impact === 'minor').length,
          total: axe.violations.length,
        },
      };
      results.push(summary);
      console.log(
        `${route}: violations=${summary.counts.total} (critical=${summary.counts.critical} serious=${summary.counts.serious} moderate=${summary.counts.moderate} minor=${summary.counts.minor})`
      );
      await context.close();
    }

    // Showcase-focused pass: each project selected on desktop & mobile
    for (const vp of [
      { label: 'desktop-1440', width: 1440, height: 900, mobile: false },
      { label: 'mobile-390', width: 390, height: 844, mobile: true },
    ]) {
      const context = await browser.newContext({
        viewport: { width: vp.width, height: vp.height },
        isMobile: vp.mobile,
      });
      const page = await context.newPage();
      await page.goto(`${BASE}/`, { waitUntil: 'networkidle' });
      await page.locator('#live-projects').scrollIntoViewIfNeeded();
      const tabs = [
        'Show SFU MSA Digital Platform',
        'Show Track2Give',
        'Show Qubiq',
        'Show Cyber-Seb Shop',
        'Show EventForge',
      ];
      for (const tab of tabs) {
        await page.getByRole('tab', { name: tab }).click();
        await page.waitForTimeout(450);
        const axe = await new AxeBuilder({ page })
          .include('#live-projects')
          .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
          .analyze();
        results.push({
          route: `/#live-projects:${vp.label}:${tab}`,
          url: `${BASE}/`,
          violations: axe.violations.map((v) => ({
            id: v.id,
            impact: v.impact,
            description: v.description,
            help: v.help,
            nodes: v.nodes.map((n) => ({
              target: n.target,
              html: n.html?.slice(0, 200),
              failureSummary: n.failureSummary,
            })),
          })),
          counts: {
            critical: axe.violations.filter((v) => v.impact === 'critical').length,
            serious: axe.violations.filter((v) => v.impact === 'serious').length,
            moderate: axe.violations.filter((v) => v.impact === 'moderate').length,
            minor: axe.violations.filter((v) => v.impact === 'minor').length,
            total: axe.violations.length,
          },
        });
        console.log(`showcase ${vp.label} ${tab}: violations=${axe.violations.length}`);
      }

      if (!vp.mobile) {
        // Command Palette open pass
        await page.keyboard.press('Control+k');
        await page.waitForTimeout(300);
        const paletteAxe = await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
          .analyze();
        results.push({
          route: '/#command-palette-open',
          url: `${BASE}/`,
          violations: paletteAxe.violations.map((v) => ({
            id: v.id,
            impact: v.impact,
            description: v.description,
            help: v.help,
            nodes: v.nodes.map((n) => ({
              target: n.target,
              html: n.html?.slice(0, 200),
              failureSummary: n.failureSummary,
            })),
          })),
          counts: {
            critical: paletteAxe.violations.filter((v) => v.impact === 'critical').length,
            serious: paletteAxe.violations.filter((v) => v.impact === 'serious').length,
            moderate: paletteAxe.violations.filter((v) => v.impact === 'moderate').length,
            minor: paletteAxe.violations.filter((v) => v.impact === 'minor').length,
            total: paletteAxe.violations.length,
          },
        });
        console.log(`command-palette-open: violations=${paletteAxe.violations.length}`);
      }
      await context.close();
    }
  } finally {
    await browser.close();
  }

  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(
    OUT,
    JSON.stringify(
      {
        base: BASE,
        capturedAt: new Date().toISOString(),
        results,
        totals: {
          routes: results.length,
          violationInstances: results.reduce((s, r) => s + r.counts.total, 0),
          critical: results.reduce((s, r) => s + r.counts.critical, 0),
          serious: results.reduce((s, r) => s + r.counts.serious, 0),
        },
      },
      null,
      2
    )
  );
  console.log(`Wrote ${OUT}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
