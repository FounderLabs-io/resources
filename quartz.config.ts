import fs from "fs"
import path from "path"
import { QuartzConfig } from "./quartz/cfg"
import * as Plugin from "./quartz/plugins"
import { QuartzEmitterPlugin } from "./quartz/plugins/types"
import { write } from "./quartz/plugins/emitters/helpers"
import { FullSlug } from "./quartz/util/path"
import { flOgImage } from "./quartz/components/FLOgImage"
import { QuartzComponentProps } from "./quartz/components/types"
import BodyConstructor from "./quartz/components/Body"
import { pageResources, renderPage } from "./quartz/components/renderPage"
import { FullPageLayout } from "./quartz/cfg"
import { defaultProcessedContent } from "./quartz/plugins/vfile"
import { sharedPageComponents, notFoundPageLayout, notFoundPageBody } from "./quartz.layout"

// Quartz's Static emitter copies quartz/static/* to /static/*. Crawlers only read
// /robots.txt, so this tiny emitter copies quartz/static/robots.txt to the site root.
const RootRobots: QuartzEmitterPlugin = () => ({
  name: "RootRobots",
  async *emit(ctx) {
    const src = path.join("quartz", "static", "robots.txt")
    yield write({ ctx, slug: "robots" as FullSlug, ext: ".txt", content: fs.readFileSync(src, "utf8") })
  },
  async *partialEmit() {},
})

// Branded 404 (R9). Same as Quartz's NotFoundPage emitter, but with the site
// sidebar (title, search, theme, Explorer) and the FLNotFound body, which lists
// the guides, so it gets allFiles. Replaces Plugin.NotFoundPage() below.
const FLNotFoundPage: QuartzEmitterPlugin = () => {
  const opts: FullPageLayout = { ...sharedPageComponents, ...notFoundPageLayout, pageBody: notFoundPageBody }
  const Body = BodyConstructor()
  return {
    name: "404Page",
    getQuartzComponents() {
      return [opts.head, ...opts.header, Body, ...opts.beforeBody, opts.pageBody, ...opts.afterBody, ...opts.left, ...opts.right, opts.footer]
    },
    async *emit(ctx, content, resources) {
      const cfg = ctx.cfg.configuration
      const slug = "404" as FullSlug
      const url = new URL(`https://${cfg.baseUrl ?? "example.com"}`)
      const path = url.pathname as FullSlug
      const title = "Page not found"
      const [tree, vfile] = defaultProcessedContent({
        slug,
        text: title,
        description: "That page isn't here (yet). Search the site or pick a guide.",
        frontmatter: { title, tags: [] },
      })
      const externalResources = pageResources(path, resources)
      const componentData: QuartzComponentProps = {
        ctx,
        fileData: vfile.data,
        externalResources,
        cfg,
        children: [],
        tree,
        allFiles: content.map((c) => c[1].data),
      }
      yield write({ ctx, content: renderPage(cfg, slug, componentData, opts, externalResources), slug, ext: ".html" })
    },
    async *partialEmit() {},
  }
}

/**
 * Quartz 4 Configuration
 *
 * See https://quartz.jzhao.xyz/configuration for more information.
 */
const config: QuartzConfig = {
  configuration: {
    pageTitle: "FounderLabs Resources",
    pageTitleSuffix: "",
    enableSPA: true,
    enablePopovers: true,
    analytics: {
      provider: "plausible",
    },
    locale: "en-US",
    baseUrl: "resources.founderlabs.io",
    ignorePatterns: ["private", "templates", ".obsidian"],
    defaultDateType: "modified",
    theme: {
      // Self-hosted latin variable woff2 (quartz/static/fonts, @font-face in custom.scss)
      fontOrigin: "local",
      cdnCaching: true,
      typography: {
        header: "Bricolage Grotesque",
        body: "Inter",
        code: "SFMono-Regular",
      },
      // founderlabs.io tokens (D1); dark palette from the Tailwind slates (D10).
      // Contrast ratios: PAI WORK fl-resources-design/t1-report.md
      colors: {
        lightMode: {
          light: "#ffffff",
          lightgray: "#e2e8f0",
          gray: "#64748b",
          darkgray: "#1f2937",
          dark: "#111827",
          secondary: "#2563eb",
          tertiary: "#1e40af",
          highlight: "#f8fafc",
          textHighlight: "#fef08a",
        },
        darkMode: {
          light: "#0f172a",
          lightgray: "#334155",
          gray: "#94a3b8",
          darkgray: "#cbd5e1",
          dark: "#f1f5f9",
          secondary: "#60a5fa",
          tertiary: "#93c5fd",
          highlight: "#1e293b",
          textHighlight: "#854d0e",
        },
      },
    },
  },
  plugins: {
    transformers: [
      Plugin.FrontMatter(),
      Plugin.CreatedModifiedDate({
        priority: ["frontmatter", "git", "filesystem"],
      }),
      Plugin.SyntaxHighlighting({
        theme: {
          light: "github-light",
          dark: "github-dark",
        },
        keepBackground: false,
      }),
      Plugin.ObsidianFlavoredMarkdown({ enableInHtmlEmbed: false }),
      Plugin.GitHubFlavoredMarkdown(),
      Plugin.TableOfContents(),
      Plugin.CrawlLinks({ markdownLinkResolution: "shortest" }),
      Plugin.Description(),
    ],
    filters: [Plugin.RemoveDrafts()],
    emitters: [
      Plugin.AliasRedirects(),
      Plugin.ComponentResources(),
      Plugin.ContentPage(),
      Plugin.FolderPage(),
      Plugin.TagPage(),
      Plugin.ContentIndex({
        enableSiteMap: true,
        enableRSS: true,
      }),
      Plugin.Assets(),
      Plugin.Static(),
      RootRobots(),
      Plugin.Favicon(),
      FLNotFoundPage(),
      // Comment out CustomOgImages to speed up build time
      Plugin.CustomOgImages({ imageStructure: flOgImage }),
    ],
  },
}

export default config
