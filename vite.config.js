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

  return html.replace('<div id="root"></div>', `<div id="root">${bodyHtml}</div>`);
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
        <main class="app-shell">
          <header>
            <img src="/logo" alt="CampusRide official logo" width="1214" height="1214" />
            <h1>${escapeHtml(FIND_TITLE)}</h1>
            <p>Ride Together, Go Further.</p>
            <p>${escapeHtml(FIND_DESC)}</p>
            <nav aria-label="Primary">
              <a href="/find">Find Ride</a>
              <a href="/gallery">Media &amp; Gallery</a>
              <a href="/rate">Rate</a>
              <a href="/legal">Legal &amp; Policies</a>
            </nav>
          </header>
          <section aria-label="About CampusRide">
            <h2>Student Ride Sharing for SRM University-AP</h2>
            <p>Find or offer rides between SRM University-AP campus, Mangalagiri, Vijayawada, and Guntur with fellow students.</p>
          </section>
          <footer>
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
          <figure>
            <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.alt)}" width="${item.width}" height="${item.height}" />
            <figcaption>
              <h2>${escapeHtml(item.title)}</h2>
              <p>${escapeHtml(item.caption)}</p>
            </figcaption>
          </figure>`
      ).join('\n');

      const galleryBody = `
        <main class="gallery-page">
          <header class="gallery-header">
            <h1>${escapeHtml(GALLERY_TITLE)}</h1>
            <p>Explore our posters, campaigns and community moments.</p>
            <p>Ride Together, Go Further.</p>
            <nav aria-label="Primary">
              <a href="/find">Find Ride</a>
              <a href="/rate">Rate</a>
              <a href="/legal">Legal &amp; Policies</a>
            </nav>
          </header>
          <section aria-label="CampusRide Media Gallery">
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
