import { PageLayout, SharedLayout } from "./quartz/cfg"
import * as Component from "./quartz/components"
import FLHead from "./quartz/components/FLHead"
import FLPageTitle from "./quartz/components/FLPageTitle"
import FLFooter from "./quartz/components/FLFooter"
import FLContentMeta from "./quartz/components/FLContentMeta"
import FLNotFound from "./quartz/components/FLNotFound"
import { FLSkipLink, FLMainAnchor } from "./quartz/components/FLSkipLink"

// Explorer order (D4): guides A-Z first, then the Curated Bookmarks landing page,
// then any other folder, and the bookmarks/ archive folder last. Weekly posts
// inside bookmarks/ sort newest first.
// Self-contained on purpose: Quartz serializes sortFn/mapFn into the client script.
const explorerOptions = {
  // No inner named functions here: esbuild keepNames would wrap them in __name(),
  // which does not exist in the browser.
  sortFn: (a: any, b: any) => {
    const ra = a.isFolder ? (a.slugSegment === "bookmarks" ? 3 : 2) : a.slugSegment === "Curated-Bookmarks" ? 1 : 0
    const rb = b.isFolder ? (b.slugSegment === "bookmarks" ? 3 : 2) : b.slugSegment === "Curated-Bookmarks" ? 1 : 0
    if (ra !== rb) return ra - rb
    if (!a.isFolder && !b.isFolder && a.slug.startsWith("bookmarks/") && b.slug.startsWith("bookmarks/")) {
      return b.slug.localeCompare(a.slug)
    }
    return a.displayName.localeCompare(b.displayName, undefined, { numeric: true, sensitivity: "base" })
  },
  // "Week of Nov 30, 2026 — 4 links" -> "Nov 30, 2026" so weekly entries fit on one line
  mapFn: (node: any) => {
    if (!node.isFolder && node.slug.startsWith("bookmarks/")) {
      node.displayName = node.displayName.replace(/^Week of /, "").replace(/\s+—\s+\d+\s+links?$/, "")
    }
  },
}

const slugOf = (page: any): string => page.fileData.slug ?? ""

// Breadcrumbs only where they add a level the H1 doesn't already say (D14):
// e.g. bookmarks/2026-11-30 and tag pages; not on top-level pages or folder indexes.
// showCurrentPage: false, so the last crumb never repeats the H1.
const breadcrumbsAddInfo = (page: any) => {
  const slug = slugOf(page)
  return slug.includes("/") && !slug.endsWith("/index")
}

// Date + reading time are noise on index-like pages (D14).
const isIndexLike = (page: any) => {
  const slug = slugOf(page)
  return slug === "index" || slug === "Curated-Bookmarks" || slug.endsWith("/index")
}

// Bookmarks pages keep their tags in frontmatter (RSS, tag pages) but don't show them.
const isBookmarksPage = (page: any) => {
  const slug = slugOf(page)
  return slug === "Curated-Bookmarks" || slug.startsWith("bookmarks/")
}

// TOC only on long guides (D3).
const isLongPage = (page: any) => {
  const toc = page.fileData.toc ?? []
  const words = (page.fileData.text ?? "").split(/\s+/).length
  return toc.length >= 5 && words >= 1200
}

// components shared across all pages
export const sharedPageComponents: SharedLayout = {
  head: FLHead(),
  header: [],
  afterBody: [],
  footer: FLFooter({
    links: {
      "FounderLabs Community": "https://founderlabs.io/community",
      "Startup Founder Newsletter": "https://writings.founderlabs.io",
    },
  }),
}

// components for pages that display a single page (e.g. a single note)
export const defaultContentPageLayout: PageLayout = {
  beforeBody: [
    FLMainAnchor(),
    Component.ConditionalRender({ component: Component.Breadcrumbs({ showCurrentPage: false }), condition: breadcrumbsAddInfo }),
    Component.ArticleTitle(),
    // reading time only; no dates (R2 guides, round 3 week posts: the title is the date range)
    Component.ConditionalRender({ component: FLContentMeta(), condition: (p) => !isIndexLike(p) }),
    Component.ConditionalRender({ component: Component.TagList(), condition: (p) => !isBookmarksPage(p) }),
  ],
  left: [
    FLSkipLink(),
    FLPageTitle(),
    Component.MobileOnly(Component.Spacer()),
    Component.Flex({
      components: [
        {
          Component: Component.Search(),
          grow: true,
        },
        // No ReaderMode: one toolbar on every page type (search + theme), P2 round 3
        { Component: Component.Darkmode() },
      ],
    }),
    Component.Explorer(explorerOptions),
  ],
  right: [
    Component.DesktopOnly(
      Component.ConditionalRender({ component: Component.TableOfContents(), condition: isLongPage }),
    ),
  ],
}

// components for pages that display lists of pages (e.g. tags or folders)
export const defaultListPageLayout: PageLayout = {
  beforeBody: [
    FLMainAnchor(),
    Component.ConditionalRender({ component: Component.Breadcrumbs({ showCurrentPage: false }), condition: breadcrumbsAddInfo }),
    Component.ArticleTitle(),
  ],
  left: [
    FLSkipLink(),
    FLPageTitle(),
    Component.MobileOnly(Component.Spacer()),
    Component.Flex({
      components: [
        {
          Component: Component.Search(),
          grow: true,
        },
        { Component: Component.Darkmode() },
      ],
    }),
    Component.Explorer(explorerOptions),
  ],
  right: [],
}

// Branded 404 (R9): the list-page sidebar (title, search, theme, Explorer) around the
// FLNotFound body. Used by the FLNotFoundPage emitter in quartz.config.ts.
export const notFoundPageLayout: PageLayout = {
  beforeBody: [FLMainAnchor()],
  left: defaultListPageLayout.left,
  right: [],
}
export const notFoundPageBody = FLNotFound()
