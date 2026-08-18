import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import AppRoutes from './routes'
import { blogPosts } from './data/blog'

/**
 * Build-time render target. scripts/prerender.mjs imports this from the SSR
 * bundle and calls render() once per route.
 *
 * The posts are re-exported so the prerenderer can build per-post metadata and
 * the sitemap from the same data the pages render, without parsing the source.
 */
export function render(url) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <AppRoutes />
      </StaticRouter>
    </StrictMode>,
  )
}

export { blogPosts }
