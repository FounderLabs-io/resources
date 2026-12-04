// FounderLabs head: wraps the stock Quartz Head instead of forking it (D9, D13).
// Adds: canonical link, Inter preload, SVG favicon, data-cfasync="false" on the
// head scripts (so Cloudflare Rocket Loader leaves the theme prescript alone),
// og:url/twitter:url fixed to the canonical URL, and the og:image:type MIME fix.
import { cloneElement, Fragment, toChildArray, VNode } from "preact"
import Head from "./Head"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"

export const INTER_WOFF2 = "/static/fonts/inter-latin-wght-normal.woff2"
export const BRICOLAGE_WOFF2 = "/static/fonts/bricolage-grotesque-latin-wght-normal.woff2"

export function canonicalUrl(baseUrl: string, slug: string): string {
  let path = slug
  if (path === "index") path = ""
  else if (path.endsWith("/index")) path = path.slice(0, -"index".length)
  return `https://${baseUrl}/${path}`
}

function rewrite(node: any, canonical: string): any {
  if (!node || typeof node !== "object") return node
  const vnode = node as VNode<any>
  if (vnode.type === Fragment) {
    const kids = toChildArray(vnode.props.children).map((c) => rewrite(c, canonical))
    return cloneElement(vnode, {}, ...kids)
  }
  const p = vnode.props ?? {}
  if (vnode.type === "script") return cloneElement(vnode, { "data-cfasync": "false" })
  if (vnode.type === "meta") {
    if (p.property === "og:url" || p.property === "twitter:url") {
      return cloneElement(vnode, { content: canonical })
    }
    if (p.property === "og:image:type" && typeof p.content === "string") {
      return cloneElement(vnode, { content: p.content.replace("image/.", "image/") })
    }
  }
  if (vnode.type === "link" && p.rel === "preconnect") return null
  if (vnode.type === "link" && p.rel === "icon") {
    return cloneElement(vnode, { type: "image/png", sizes: "96x96" })
  }
  return vnode
}

export default (() => {
  const StockHead = Head()
  const FLHead: QuartzComponent = (props: QuartzComponentProps) => {
    const head = StockHead(props) as VNode<any>
    const { cfg, fileData } = props
    const canonical =
      fileData.slug === "404"
        ? `https://${cfg.baseUrl}/`
        : canonicalUrl(cfg.baseUrl ?? "example.com", fileData.slug!)
    const kids = toChildArray(head.props.children).map((c) => rewrite(c, canonical))
    // preload both fonts right after <meta charset>, ahead of the stylesheet (R8).
    // The 404 page is served at any path, so it gets <base href="/"> first:
    // its relative links (Explorer, search results, title) then resolve from the root.
    const charsetAt = kids.findIndex((k: any) => k?.type === "meta" && k.props?.charSet)
    const base = fileData.slug === "404" ? [<base href={new URL(`https://${cfg.baseUrl}`).pathname} />] : []
    kids.splice(
      charsetAt + 1,
      0,
      ...base,
      <link rel="preload" href={INTER_WOFF2} as="font" type="font/woff2" crossOrigin="anonymous" />,
      <link rel="preload" href={BRICOLAGE_WOFF2} as="font" type="font/woff2" crossOrigin="anonymous" />,
    )
    return cloneElement(
      head,
      {},
      ...kids,
      <link rel="icon" href="/static/favicon.svg" type="image/svg+xml" />,
      <link rel="canonical" href={canonical} />,
      <meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)" />,
      <meta name="theme-color" content="#0f172a" media="(prefers-color-scheme: dark)" />,
    )
  }
  FLHead.css = StockHead.css
  FLHead.beforeDOMLoaded = StockHead.beforeDOMLoaded
  FLHead.afterDOMLoaded = StockHead.afterDOMLoaded
  return FLHead
}) satisfies QuartzComponentConstructor
