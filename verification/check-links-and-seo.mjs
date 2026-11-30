import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { chromium } from 'playwright';

const BASE = process.argv[2] || 'http://127.0.0.1:4173';
const OUT = path.resolve('verification/reports/phase-6/links-seo-report.json');
const EXPECTED_PDF_SHA256 = '7B07E137972CBC72D4E0346AF4DD3C62DD44D67EDAC6EE0209DF7C2FCE635371';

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

async function launchBrowser() {
  for (const channel of ['chrome', 'msedge', undefined]) {
    try {
      return await chromium.launch({ ...(channel ? { channel } : {}), headless: true });
    } catch {
      // try next engine
    }
  }
  throw new Error('No Chromium browser available for links/SEO verification.');
}

async function main() {
  const browser = await launchBrowser();
  const report = {
    base: BASE,
    checkedAt: new Date().toISOString(),
    staticFiles: [],
    pdfSha256Verified: false,
    sitemapCoverage: null,
    robotsTxtOk: false,
    routes: [],
    internalLinksChecked: 0,
    brokenInternalLinks: [],
    notFoundCheck: null,
    failures: [],
  };

  try {
    // 1. Verify required static files & Co-op PDF integrity
    const staticPaths = [
      '/robots.txt',
      '/sitemap.xml',
      '/_headers',
      '/_redirects',
      '/404.html',
      '/404-redirect.js',
      '/favicon.svg',
      '/og-image.jpg',
      '/resumes/Abdalla-Elboraei-Coop-Resume-Nov-2026.pdf',
    ];
    for (const p of staticPaths) {
      const res = await fetch(`${BASE}${p}`);
      const buf = Buffer.from(await res.arrayBuffer());
      const entry = {
        path: p,
        status: res.status,
        contentType: res.headers.get('content-type'),
        bytes: buf.length,
      };
      if (p.endsWith('.pdf')) {
        const hash = crypto.createHash('sha256').update(buf).digest('hex').toUpperCase();
        entry.sha256 = hash;
        report.pdfSha256Verified = hash === EXPECTED_PDF_SHA256;
        if (!report.pdfSha256Verified) {
          report.failures.push(`Co-op PDF hash mismatch: ${hash}`);
        }
      }
      if (p === '/sitemap.xml') {
        const xml = buf.toString('utf8');
        const locs = Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g)).map((m) => m[1]);
        const normalizedPaths = locs.map((l) => {
          try {
            return new URL(l, BASE).pathname.replace(/\/+$/, '') || '/';
          } catch {
            return l;
          }
        });
        const missingFromSitemap = ROUTES.filter((r) => !normalizedPaths.includes(r));
        report.sitemapCoverage = { count: locs.length, missingFromSitemap };
        if (missingFromSitemap.length > 0) {
          report.failures.push(`Sitemap missing routes: ${missingFromSitemap.join(', ')}`);
        }
      }
      if (p === '/robots.txt') {
        const txt = buf.toString('utf8');
        report.robotsTxtOk = /User-agent:\s*\*/i.test(txt) && /Allow:\s*\//i.test(txt);
        if (!report.robotsTxtOk) report.failures.push('robots.txt invalid directives');
      }
      if (!res.ok) report.failures.push(`Static endpoint failed: ${p} (${res.status})`);
      report.staticFiles.push(entry);
    }

    // 2. Audit SEO tags, JSON-LD, and internal anchors across all 12 routes
    const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    const page = await context.newPage();
    const seenTitles = new Map();
    const seenDescriptions = new Map();
    const checkedAnchors = new Set();

    for (const route of ROUTES) {
      await page.goto(`${BASE}${route}`, { waitUntil: 'networkidle' });
      const data = await page.evaluate(() => {
        const getMeta = (sel) => document.querySelector(sel)?.getAttribute('content') || null;
        const canonical = document.querySelector('link[rel="canonical"]')?.getAttribute('href') || null;
        const ldJsonRaw = Array.from(document.querySelectorAll('script[type="application/ld+json"]')).map(
          (s) => s.textContent || ''
        );
        let ldJsonValid = false;
        let ldType = null;
        try {
          if (ldJsonRaw.length > 0) {
            const parsed = JSON.parse(ldJsonRaw[0]);
            ldJsonValid = Boolean(parsed['@context'] && parsed['@type']);
            ldType = parsed['@type'];
          }
        } catch {
          ldJsonValid = false;
        }
        const internalHrefs = Array.from(document.querySelectorAll('a[href^="/"]')).map((a) => ({
          href: a.getAttribute('href'),
          text: (a.textContent || '').trim().slice(0, 40),
        }));
        return {
          title: document.title,
          description: getMeta('meta[name="description"]'),
          robots: getMeta('meta[name="robots"]'),
          canonical,
          ogTitle: getMeta('meta[property="og:title"]'),
          ogDesc: getMeta('meta[property="og:description"]'),
          ogUrl: getMeta('meta[property="og:url"]'),
          ogImage: getMeta('meta[property="og:image"]'),
          twitterCard: getMeta('meta[name="twitter:card"]'),
          ldJsonValid,
          ldType,
          internalHrefs,
        };
      });

      if (seenTitles.has(data.title)) {
        report.failures.push(`Duplicate title: ${data.title} on ${route} & ${seenTitles.get(data.title)}`);
      }
      seenTitles.set(data.title, route);
      if (seenDescriptions.has(data.description)) {
        report.failures.push(`Duplicate description on ${route}`);
      }
      seenDescriptions.set(data.description, route);

      if (!data.ldJsonValid || data.robots !== 'index, follow' || !data.canonical?.endsWith(route === '/' ? '/' : route)) {
        report.failures.push(`SEO tag validation failed on ${route}`);
      }

      for (const link of data.internalHrefs) {
        if (!link.href || checkedAnchors.has(link.href)) continue;
        checkedAnchors.add(link.href);
        const cleanHref = link.href.split('#')[0] || '/';
        if (!ROUTES.includes(cleanHref)) {
          const r = await fetch(`${BASE}${link.href}`);
          const ct = r.headers.get('content-type') || '';
          if (!r.ok || ct.includes('text/html')) {
            report.brokenInternalLinks.push({ from: route, href: link.href, status: r.status, contentType: ct });
            report.failures.push(`Broken internal link from ${route}: ${link.href}`);
          }
        }
      }

      report.routes.push({
        route,
        title: data.title,
        canonical: data.canonical,
        robots: data.robots,
        ldJsonValid: data.ldJsonValid,
        internalAnchorCount: data.internalHrefs.length,
      });
    }
    report.internalLinksChecked = checkedAnchors.size;

    // 3. Verify 404 fallback + noindex
    await page.goto(`${BASE}/unknown-phase6-seo-route`, { waitUntil: 'networkidle' });
    report.notFoundCheck = await page.evaluate(() => ({
      h1: document.querySelector('h1')?.textContent?.trim() || null,
      robots: document.querySelector('meta[name="robots"]')?.getAttribute('content') || null,
    }));
    if (report.notFoundCheck.robots !== 'noindex, nofollow') {
      report.failures.push(`404 route missing noindex, nofollow: ${JSON.stringify(report.notFoundCheck)}`);
    }

    await context.close();
  } finally {
    await browser.close();
  }

  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(report, null, 2));
  console.log(
    `Links & SEO checked: routes=${report.routes.length}, static=${report.staticFiles.length}, internalLinks=${report.internalLinksChecked}, pdfVerified=${report.pdfSha256Verified}, failures=${report.failures.length}`
  );
  if (report.failures.length > 0) {
    console.error(report.failures);
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
