import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = path.resolve(import.meta.dirname, '..');
const DIST_DIR = path.join(ROOT, 'dist');
const SSR_DIR = path.join(ROOT, 'dist-ssr');
const SSR_ENTRY = pathToFileURL(path.join(SSR_DIR, 'entry-server.js')).href;

function escapeHtmlAttr(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function escapeHtmlText(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function replaceTag(html, pattern, replacement) {
  if (!pattern.test(html)) {
    throw new Error(`Expected template pattern not found: ${pattern}`);
  }
  return html.replace(pattern, replacement);
}

async function run() {
  const template = fs.readFileSync(path.join(DIST_DIR, 'index.html'), 'utf8');
  const { render, PRERENDER_ROUTES } = await import(SSR_ENTRY);

  const targets = [...PRERENDER_ROUTES, '/404'];

  for (const route of targets) {
    const { html: appHtml, meta, jsonLd } = render(route);
    const canonicalUrl = `https://thozho.tech${meta.canonicalPath}`;
    const safeTitle = escapeHtmlText(meta.title);
    const safeAttrTitle = escapeHtmlAttr(meta.title);
    const safeAttrDesc = escapeHtmlAttr(meta.description);
    const safeRobots = escapeHtmlAttr(meta.robots);
    const safeCanonical = escapeHtmlAttr(canonicalUrl);
    const safeJsonLd = JSON.stringify(jsonLd).replaceAll('<', '\\u003c');

    let page = template;
    page = replaceTag(page, /<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`);
    page = replaceTag(
      page,
      /<meta\s+name="description"[\s\S]*?\/>/,
      `<meta name="description" content="${safeAttrDesc}" />`
    );
    page = replaceTag(
      page,
      /<meta\s+name="robots"[\s\S]*?\/>/,
      `<meta name="robots" content="${safeRobots}" />`
    );
    page = replaceTag(
      page,
      /<link\s+rel="canonical"[\s\S]*?\/>/,
      `<link rel="canonical" href="${safeCanonical}" />`
    );
    page = replaceTag(
      page,
      /<meta\s+property="og:title"[\s\S]*?\/>/,
      `<meta property="og:title" content="${safeAttrTitle}" />`
    );
    page = replaceTag(
      page,
      /<meta\s+property="og:description"[\s\S]*?\/>/,
      `<meta property="og:description" content="${safeAttrDesc}" />`
    );
    page = replaceTag(
      page,
      /<meta\s+property="og:url"[\s\S]*?\/>/,
      `<meta property="og:url" content="${safeCanonical}" />`
    );
    page = replaceTag(
      page,
      /<meta\s+name="twitter:title"[\s\S]*?\/>/,
      `<meta name="twitter:title" content="${safeAttrTitle}" />`
    );
    page = replaceTag(
      page,
      /<meta\s+name="twitter:description"[\s\S]*?\/>/,
      `<meta name="twitter:description" content="${safeAttrDesc}" />`
    );
    page = replaceTag(
      page,
      /<\/head>/,
      `    <script id="thozho-jsonld" type="application/ld+json">${safeJsonLd}</script>\n  </head>`
    );
    page = replaceTag(
      page,
      /<div id="root"><\/div>/,
      `<div id="root">${appHtml}</div>`
    );

    if (route === '/') {
      fs.writeFileSync(path.join(DIST_DIR, 'index.html'), page, 'utf8');
    } else if (route === '/404') {
      fs.writeFileSync(path.join(DIST_DIR, '404.html'), page, 'utf8');
    } else {
      const dir = path.join(DIST_DIR, route.slice(1));
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(path.join(dir, 'index.html'), page, 'utf8');
    }
  }

  // Write a clean CSR-only shell for /admin (empty #root, noindex, no homepage flash)
  let adminShell = template;
  adminShell = replaceTag(
    adminShell,
    /<title>[\s\S]*?<\/title>/,
    '<title>Admin Inbox | Thozho Technologies</title>'
  );
  adminShell = replaceTag(
    adminShell,
    /<meta\s+name="robots"[\s\S]*?\/>/,
    '<meta name="robots" content="noindex, nofollow" />'
  );
  const adminDir = path.join(DIST_DIR, 'admin');
  fs.mkdirSync(adminDir, { recursive: true });
  fs.writeFileSync(path.join(adminDir, 'index.html'), adminShell, 'utf8');

  fs.rmSync(SSR_DIR, { recursive: true, force: true });
  console.log(`Prerendered ${targets.length} routes + /admin shell into dist/`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
