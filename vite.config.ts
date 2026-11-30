import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { defineConfig, loadEnv } from 'vite';

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

/** Six verified unreferenced legacy `.jpg` plates excluded from dist output. */
const UNREFERENCED_LEGACY_IMAGES = new Set([
  'monolith_editorial_studio_1795906357774.jpg',
  'project_cyberseb_study_1795906360293.jpg',
  'project_sfu_msa_study_1795906359514.jpg',
  'obsidian_hero_monolith_1795906356999.jpg',
  'project_track2give_study_1795906359987.jpg',
  'aether_atmospheric_horizon_1795906360200.jpg',
]);

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, projectRoot, '');
  const rawSiteUrl = (env.VITE_SITE_URL || '').trim().replace(/\/+$/, '');
  const siteUrl = /^https?:\/\//i.test(rawSiteUrl) ? rawSiteUrl : '';
  let resolvedOutDir = 'dist';

  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'aether-site-url-seo',
        apply: 'build',
        configResolved(config) {
          resolvedOutDir = config.build.outDir || 'dist';
        },
        transformIndexHtml(html) {
          if (!siteUrl) return html;
          return html
            .replace(
              /<meta property="og:image" content="\/og-image\.jpg" \/>/,
              `<meta property="og:image" content="${siteUrl}/og-image.jpg" />`
            )
            .replace(
              /<meta name="twitter:image" content="\/og-image\.jpg" \/>/,
              `<meta name="twitter:image" content="${siteUrl}/og-image.jpg" />`
            );
        },
        closeBundle(error?: Error): void {
          if (error || !siteUrl) return;
          const distDir = path.resolve(projectRoot, resolvedOutDir);
          const sitemapPath = path.join(distDir, 'sitemap.xml');
          if (fs.existsSync(sitemapPath)) {
            const xml = fs
              .readFileSync(sitemapPath, 'utf8')
              .replace(/<loc>(\/[^<]*)<\/loc>/g, `<loc>${siteUrl}$1</loc>`);
            fs.writeFileSync(sitemapPath, xml);
          }
          const robotsPath = path.join(distDir, 'robots.txt');
          if (fs.existsSync(robotsPath)) {
            const txt = fs.readFileSync(robotsPath, 'utf8');
            if (!/^Sitemap:/im.test(txt)) {
              fs.writeFileSync(robotsPath, `${txt.trimEnd()}\nSitemap: ${siteUrl}/sitemap.xml\n`);
            }
          }
        },
      },
      // Copies referenced src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." still resolve in production builds while omitting dead source plates.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(projectRoot, resolvedOutDir);
          const srcAssets = path.resolve(projectRoot, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {
              recursive: true,
              force: true,
              filter: (srcPath) => !UNREFERENCED_LEGACY_IMAGES.has(path.basename(srcPath)),
            });
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(projectRoot, '.'),
      },
    },
    build: {
      // Three.js is lazy-loaded with Qubiq (~530 kB). Threshold raised so the
      // isolated vendor chunk does not falsely flag the main application entry.
      chunkSizeWarningLimit: 600,
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules/three')) return 'three';
            if (id.includes('node_modules/motion')) return 'motion';
            if (id.includes('node_modules/lucide-react')) return 'icons';
          },
        },
      },
    },
    // History API clean URLs: unknown paths fall back to index.html so
    // direct loads / refreshes of /worlds, /career, etc. resolve correctly.
    appType: 'spa',
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
    preview: {
      // Same SPA fallback behavior for `npm run preview`.
    },
  };
});
