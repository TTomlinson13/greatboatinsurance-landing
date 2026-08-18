/**
 * Build-time prerenderer.
 *
 * The site was a client-rendered SPA: every URL returned the same shell whose
 * entire body was `<div id="root"></div>`. Google renders JavaScript but defers
 * it, and the AI crawlers that matter here — ClaudeBot, PerplexityBot,
 * OAI-SearchBot, CCBot, meta-externalagent — do not execute it at all, so they
 * saw eight words of nav and a copyright line.
 *
 * Each route is rendered to real HTML at build time. The client bundle then
 * hydrates it, leaving the SPA behaviour intact.
 *
 * Run after `vite build` and `vite build --ssr`. See package.json.
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const DIST = join(ROOT, 'dist')
const SSR_ENTRY = join(ROOT, 'dist-ssr', 'entry-server.js')
const ORIGIN = 'https://greatboatinsurance.com'
const PHONE = '+1-800-616-1418'
const IMAGE = `${ORIGIN}/favicon.svg`

const escapeAttr = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const escapeText = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** `</script>` inside JSON-LD would close the tag early. */
const jsonLd = (obj) =>
  JSON.stringify(obj).replace(/</g, '\\u003c').replace(/>/g, '\\u003e')

const wordCount = (md) =>
  String(md).replace(/[#*`>_\-]/g, ' ').split(/\s+/).filter(Boolean).length

const AGENCY = {
  '@type': 'InsuranceAgency',
  '@id': `${ORIGIN}/#agency`,
  name: 'Great Boat Insurance',
  legalName: 'Tomlinson & Co Inc.',
  url: ORIGIN,
  telephone: PHONE,
  foundingDate: '1966',
  description:
    'Florida boat and watercraft insurance from an independent agency — hull, liability, uninsured boater, towing and personal effects, quoted across multiple carriers.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '921 Douglas Ave #102',
    addressLocality: 'Altamonte Springs',
    addressRegion: 'FL',
    postalCode: '32714',
    addressCountry: 'US',
  },
  areaServed: { '@type': 'State', name: 'Florida' },
  knowsAbout: [
    'Florida boat insurance',
    'Watercraft liability coverage',
    'Hull damage coverage',
    'Uninsured boater coverage',
    'Emergency towing and on-water assistance',
    'Personal effects coverage for boaters',
  ],
  sameAs: [
    'https://tomlinsonandco.com',
    'https://hoinsurance.com',
    'https://floridauto.com',
  ],
}

const PUBLISHER = {
  '@type': 'Organization',
  '@id': `${ORIGIN}/#agency`,
  name: 'Great Boat Insurance',
  url: ORIGIN,
}

const breadcrumbs = (trail) => ({
  '@type': 'BreadcrumbList',
  itemListElement: trail.map((item, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: item.name,
    item: `${ORIGIN}${item.path}`,
  })),
})

function applyHead(html, { title, description, canonical, ogType, schemas }) {
  let out = html
  const swap = (pattern, replacement) => {
    if (pattern.test(out)) out = out.replace(pattern, replacement)
  }

  swap(/<title>[\s\S]*?<\/title>/, `<title>${escapeText(title)}</title>`)
  swap(
    /<meta name="description" content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${escapeAttr(description)}" />`,
  )
  swap(
    /<link rel="canonical" href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${escapeAttr(canonical)}" />`,
  )

  const injected = [
    out.includes('rel="canonical"') ? null : `<link rel="canonical" href="${escapeAttr(canonical)}" />`,
    `<meta property="og:type" content="${escapeAttr(ogType)}" />`,
    `<meta property="og:url" content="${escapeAttr(canonical)}" />`,
    `<meta property="og:title" content="${escapeAttr(title)}" />`,
    `<meta property="og:description" content="${escapeAttr(description)}" />`,
    ...schemas.map(
      (s) =>
        `<script type="application/ld+json">${jsonLd({
          '@context': 'https://schema.org',
          ...s,
        })}</script>`,
    ),
  ]
    .filter(Boolean)
    .join('\n    ')

  return out.replace('</head>', `  ${injected}\n  </head>`)
}

if (!existsSync(SSR_ENTRY)) {
  console.error(`prerender: SSR bundle missing at ${SSR_ENTRY}`)
  process.exit(1)
}

const template = readFileSync(join(DIST, 'index.html'), 'utf-8')
const { render, blogPosts } = await import(pathToFileURL(SSR_ENTRY).href)

const BLOG_DESCRIPTION =
  'Florida boat insurance guides: what coverage every boater needs, hull damage versus liability, uninsured watercraft protection, and how to choose a policy.'

const routes = [
  {
    url: '/',
    out: 'index.html',
    title: 'Great Boat Insurance - Florida Watercraft Coverage | Tomlinson & Co',
    description:
      "Florida's best boat and watercraft insurance. Hull, liability, towing, personal effects. Get a free quote from Tomlinson & Co — 150+ carriers, since 1966. Call 800-616-1418.",
    ogType: 'website',
    schemas: [
      AGENCY,
      {
        '@type': 'WebSite',
        '@id': `${ORIGIN}/#website`,
        url: ORIGIN,
        name: 'Great Boat Insurance',
        publisher: { '@id': `${ORIGIN}/#agency` },
      },
    ],
  },
  {
    url: '/blog',
    out: join('blog', 'index.html'),
    title: 'Florida Boat Insurance Guides | Great Boat Insurance',
    description: BLOG_DESCRIPTION,
    ogType: 'website',
    schemas: [
      {
        '@type': 'Blog',
        '@id': `${ORIGIN}/blog#blog`,
        url: `${ORIGIN}/blog`,
        name: 'Boat Insurance Resources',
        description: BLOG_DESCRIPTION,
        publisher: { '@id': `${ORIGIN}/#agency` },
      },
      breadcrumbs([
        { name: 'Home', path: '/' },
        { name: 'Blog', path: '/blog' },
      ]),
    ],
  },
  ...blogPosts.map((post) => ({
    url: `/blog/${post.slug}`,
    out: join('blog', `${post.slug}.html`),
    title: `${post.title} | Great Boat Insurance`,
    description: post.excerpt,
    ogType: 'article',
    schemas: [
      {
        '@type': 'BlogPosting',
        '@id': `${ORIGIN}/blog/${post.slug}#post`,
        headline: post.title,
        description: post.excerpt,
        wordCount: wordCount(post.content),
        articleSection: 'Florida Boat Insurance',
        inLanguage: 'en-US',
        image: IMAGE,
        author: { '@id': `${ORIGIN}/#agency` },
        publisher: PUBLISHER,
        isPartOf: { '@id': `${ORIGIN}/blog#blog` },
        mainEntityOfPage: { '@type': 'WebPage', '@id': `${ORIGIN}/blog/${post.slug}` },
      },
      breadcrumbs([
        { name: 'Home', path: '/' },
        { name: 'Blog', path: '/blog' },
        { name: post.title, path: `/blog/${post.slug}` },
      ]),
    ],
  })),
]

let failures = 0

for (const route of routes) {
  let appHtml
  try {
    appHtml = render(route.url)
  } catch (err) {
    console.error(`prerender: FAILED to render ${route.url}\n  ${err.stack || err}`)
    failures++
    continue
  }

  // A route that renders to almost nothing means the data did not reach the
  // component — exactly the failure prerendering exists to prevent.
  if (appHtml.replace(/<[^>]*>/g, '').trim().length < 200) {
    console.error(`prerender: FAILED ${route.url} rendered almost no text`)
    failures++
    continue
  }

  const canonical = route.url === '/' ? `${ORIGIN}/` : `${ORIGIN}${route.url}`
  let html = template.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)
  html = applyHead(html, { ...route, canonical })

  const target = join(DIST, route.out)
  mkdirSync(dirname(target), { recursive: true })
  writeFileSync(target, html, 'utf-8')

  const kb = (Buffer.byteLength(html) / 1024).toFixed(1)
  console.log(`prerender: ${route.out.padEnd(56)} ${kb.padStart(7)} kB  ${route.url}`)
}

// ---------------------------------------------------------------------------
// sitemap — built from the same route list that was just rendered, so it cannot
// drift from the content.
// ---------------------------------------------------------------------------
const PRIORITY = { '/': 1.0, '/blog': 0.7 }
const CHANGEFREQ = { '/': 'weekly', '/blog': 'weekly' }

const sitemapUrls = routes.map((r) => {
  const loc = r.url === '/' ? `${ORIGIN}/` : `${ORIGIN}${r.url}`
  return [
    '  <url>',
    `    <loc>${loc}</loc>`,
    `    <changefreq>${CHANGEFREQ[r.url] ?? 'monthly'}</changefreq>`,
    `    <priority>${(PRIORITY[r.url] ?? 0.6).toFixed(1)}</priority>`,
    '  </url>',
  ].join('\n')
})

writeFileSync(
  join(DIST, 'sitemap.xml'),
  '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    sitemapUrls.join('\n') +
    '\n</urlset>\n',
  'utf-8',
)
console.log(`prerender: sitemap.xml written with ${sitemapUrls.length} URLs`)

if (failures) {
  console.error(`\nprerender: ${failures} route(s) failed`)
  process.exit(1)
}

console.log(`\nprerender: ${routes.length} routes written`)
