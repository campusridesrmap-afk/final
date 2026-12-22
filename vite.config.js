import fs from 'node:fs';
import path from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { GALLERY_ITEMS } from './src/data/galleryData.js';

const SITE_ORIGIN = 'https://campusridesrmap.vercel.app';
const GALLERY_URL = `${SITE_ORIGIN}/gallery`;
const GALLERY_TITLE = 'CampusRide — Media & Gallery';
const GALLERY_DESC =
  'Explore CampusRide posters, campaigns and community moments from SRM University-AP. Ride Together, Go Further.';

const FIND_URL = `${SITE_ORIGIN}/find`;
const FIND_TITLE = 'CampusRide — SRM University-AP Student Carpooling';
const FIND_DESC =
  'Verified student carpooling and ridesharing platform for SRM University-AP. Multi-stop routes, direct WhatsApp contact sharing, and fair cost splitting.';

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderStaticPageHtml(baseHtml, { title, description, canonicalUrl, extraHeadHtml = '', bodyHtml }) {
  let html = baseHtml;
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${escapeHtml(description)}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${canonicalUrl}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${escapeHtml(title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${escapeHtml(description)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${canonicalUrl}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`
  );

  if (extraHeadHtml) {
    html = html.replace('</head>', `  ${extraHeadHtml}\n</head>`);
  }

  return html.replace(
    '<div id="root"></div>',
    `<div id="root"><h1 style="position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0;">${escapeHtml(title)}</h1></div>\n  <noscript>${bodyHtml}\n  </noscript>`
  );
}

function prerenderSeoRoutesPlugin() {
  return {
    name: 'prerender-seo-routes',
    apply: 'build',
    closeBundle() {
      const distDir = path.resolve(process.cwd(), 'dist');
      const baseHtmlPath = path.join(distDir, 'index.html');
      if (!fs.existsSync(baseHtmlPath)) return;

      const baseHtml = fs.readFileSync(baseHtmlPath, 'utf8');

      // 1. Prerender /find and root index.html
      const findBody = `
        <main class="app-shell" style="max-width:1120px;margin:0 auto;padding:16px 20px;font-family:Inter,system-ui,-apple-system,sans-serif;">
          <header style="display:flex;align-items:center;gap:12px;margin-bottom:16px;">
            <img src="/logo" alt="CampusRide official logo" width="40" height="40" style="width:40px;height:40px;border-radius:9999px;object-fit:cover;flex-shrink:0;" />
            <div>
              <h1 style="margin:0;font-size:1.125rem;line-height:1.3;">${escapeHtml(FIND_TITLE)}</h1>
              <p style="margin:2px 0 0;font-size:0.875rem;opacity:0.75;">Ride Together, Go Further.</p>
            </div>
          </header>
          <p style="margin:0 0 12px;font-size:0.95rem;line-height:1.5;">${escapeHtml(FIND_DESC)}</p>
          <nav aria-label="Primary" style="display:flex;gap:12px;flex-wrap:wrap;font-size:0.9rem;">
            <a href="/find">Find Ride</a>
            <a href="/gallery">Media &amp; Gallery</a>
            <a href="/rate">Rate</a>
            <a href="/legal">Legal &amp; Policies</a>
          </nav>
          <section aria-label="About CampusRide" style="margin-top:20px;">
            <h2 style="font-size:1rem;margin:0 0 6px;">Student Ride Sharing for SRM University-AP</h2>
            <p style="margin:0;font-size:0.9rem;opacity:0.85;">Find or offer rides between SRM University-AP campus, Mangalagiri, Vijayawada, and Guntur with fellow students.</p>
          </section>
          <footer style="margin-top:24px;font-size:0.85rem;opacity:0.75;">
            <p>Built exclusively for the SRM University-AP campus community.</p>
          </footer>
        </main>`;

      const findHtml = renderStaticPageHtml(baseHtml, {
        title: FIND_TITLE,
        description: FIND_DESC,
        canonicalUrl: FIND_URL,
        bodyHtml: findBody,
      });

      fs.writeFileSync(baseHtmlPath, findHtml, 'utf8');
      const findDir = path.join(distDir, 'find');
      fs.mkdirSync(findDir, { recursive: true });
      fs.writeFileSync(path.join(findDir, 'index.html'), findHtml, 'utf8');

      // 2. Prerender /gallery
      const imageGalleryLd = {
        '@context': 'https://schema.org',
        '@type': 'ImageGallery',
        name: GALLERY_TITLE,
        description: GALLERY_DESC,
        url: GALLERY_URL,
        associatedMedia: GALLERY_ITEMS.map((item) => ({
          '@type': 'ImageObject',
          name: item.title,
          caption: item.caption,
          contentUrl: `${SITE_ORIGIN}${item.src}`,
          width: item.width,
          height: item.height,
        })),
      };

      const figuresHtml = GALLERY_ITEMS.map(
        (item) => `
          <figure class="gallery-card">
            <div class="gallery-media-frame">
              <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.alt)}" width="${item.width}" height="${item.height}" class="gallery-media-asset" style="max-width:100%;height:auto;display:block;" />
            </div>
            <figcaption class="gallery-card-body">
              <h2 class="gallery-card-title">${escapeHtml(item.title)}</h2>
              <p class="gallery-card-caption">${escapeHtml(item.caption)}</p>
            </figcaption>
          </figure>`
      ).join('\n');

      const galleryBody = `
        <main class="gallery-page">
          <header class="gallery-header">
            <div>
              <h1>${escapeHtml(GALLERY_TITLE)}</h1>
              <p class="gallery-subtitle">Explore our posters, campaigns and community moments.</p>
              <p class="gallery-tagline">Ride Together, Go Further.</p>
            </div>
          </header>
          <section class="gallery-grid" aria-label="CampusRide Media Gallery">
            ${figuresHtml}
          </section>
        </main>`;

      const galleryHtml = renderStaticPageHtml(baseHtml, {
        title: GALLERY_TITLE,
        description: GALLERY_DESC,
        canonicalUrl: GALLERY_URL,
        extraHeadHtml: `<script type="application/ld+json">${JSON.stringify(imageGalleryLd)}</script>`,
        bodyHtml: galleryBody,
      });

      const galleryDir = path.join(distDir, 'gallery');
      fs.mkdirSync(galleryDir, { recursive: true });
      fs.writeFileSync(path.join(galleryDir, 'index.html'), galleryHtml, 'utf8');
    },
  };
}

function logoRoutePlugin() {
  const serveLogo = (req, res, next) => {
    const reqPath = (req.url || '').split('?')[0];
    if (reqPath === '/logo') {
      const logoFile = path.resolve(
        process.cwd(),
        'public/gallery/campusride-official-logo.webp'
      );
      if (fs.existsSync(logoFile)) {
        res.setHeader('Content-Type', 'image/webp');
        res.setHeader('Cache-Control', 'public, max-age=31536000, stale-while-revalidate=86400');
        fs.createReadStream(logoFile).pipe(res);
        return;
      }
    }
    next();
  };

  return {
    name: 'campusride-logo-route',
    configureServer(server) {
      server.middlewares.use(serveLogo);
    },
    configurePreviewServer(server) {
      server.middlewares.use(serveLogo);
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), logoRoutePlugin(), prerenderSeoRoutesPlugin()],
});
