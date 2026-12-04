import fs from "fs"
import path from "path"
import { QuartzConfig } from "./quartz/cfg"
import * as Plugin from "./quartz/plugins"
import { QuartzEmitterPlugin } from "./quartz/plugins/types"
import { write } from "./quartz/plugins/emitters/helpers"
import { FullSlug } from "./quartz/util/path"
import { flOgImage } from "./quartz/components/FLOgImage"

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
      Plugin.NotFoundPage(),
      // Comment out CustomOgImages to speed up build time
      Plugin.CustomOgImages({ imageStructure: flOgImage }),
    ],
  },
}

export default config
