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

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function prerenderGalleryPlugin() {
  return {
    name: 'prerender-gallery-html',
    apply: 'build',
    closeBundle() {
      const distDir = path.resolve(process.cwd(), 'dist');
      const baseHtmlPath = path.join(distDir, 'index.html');
      if (!fs.existsSync(baseHtmlPath)) return;

      let html = fs.readFileSync(baseHtmlPath, 'utf8');

      html = html.replace(
        /<title>[\s\S]*?<\/title>/i,
        `<title>${escapeHtml(GALLERY_TITLE)}</title>`
      );
      html = html.replace(
        /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
        `<meta name="description" content="${escapeHtml(GALLERY_DESC)}" />`
      );
      html = html.replace(
        /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
        `<link rel="canonical" href="${GALLERY_URL}" />`
      );
      html = html.replace(
        /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
        `<meta property="og:title" content="${escapeHtml(GALLERY_TITLE)}" />`
      );
      html = html.replace(
        /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
        `<meta property="og:description" content="${escapeHtml(GALLERY_DESC)}" />`
      );
      html = html.replace(
        /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
        `<meta property="og:url" content="${GALLERY_URL}" />`
      );
      html = html.replace(
        /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
        `<meta name="twitter:title" content="${escapeHtml(GALLERY_TITLE)}" />`
      );
      html = html.replace(
        /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
        `<meta name="twitter:description" content="${escapeHtml(GALLERY_DESC)}" />`
      );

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

      const ldScript = `<script type="application/ld+json">${JSON.stringify(imageGalleryLd)}</script>`;
      html = html.replace('</head>', `  ${ldScript}\n</head>`);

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

      const staticBody = `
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

      html = html.replace('<div id="root"></div>', `<div id="root">${staticBody}</div>`);

      const galleryDir = path.join(distDir, 'gallery');
      fs.mkdirSync(galleryDir, { recursive: true });
      fs.writeFileSync(path.join(galleryDir, 'index.html'), html, 'utf8');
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
  plugins: [react(), logoRoutePlugin(), prerenderGalleryPlugin()],
});
