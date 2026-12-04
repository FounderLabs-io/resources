// FounderLabs 404 page body (R9): branded message, a search button and the guide
// list. Rendered by the FLNotFoundPage emitter in quartz.config.ts with the normal
// left sidebar (title, search, theme, Explorer). Links are root-relative: FLHead
// adds <base href="/"> on the 404 page, since GitHub Pages serves it at any path.
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"

// Top-level evergreen guides: not the home page, the bookmarks pages or the tools list
export const isGuide = (slug: string) =>
  !slug.includes("/") && !["index", "404", "Curated-Bookmarks", "Suggested-Tools"].includes(slug)

export default (() => {
  const FLNotFound: QuartzComponent = ({ allFiles }: QuartzComponentProps) => {
    const guides = allFiles
      .filter((f) => isGuide(f.slug ?? ""))
      .map((f) => ({ slug: f.slug!, title: (f.frontmatter?.title as string) ?? f.slug! }))
      .sort((a, b) => a.title.localeCompare(b.title))
    return (
      <article class="popover-hint fl-404">
        <p class="fl-404-code">404</p>
        <h1>That page isn't here (yet)</h1>
        <p>
          The link may be old, or the page may still be on its way. Search the site, or pick
          a guide below.
        </p>
        <p>
          <button type="button" class="fl-404-search">
            Search the guides
          </button>
        </p>
        <h2>Guides</h2>
        <ul class="fl-404-guides">
          {guides.map((g) => (
            <li>
              <a class="internal" href={g.slug}>
                {g.title}
              </a>
            </li>
          ))}
        </ul>
        <p>
          Or browse the <a href="Curated-Bookmarks">Curated Bookmarks</a> and the{" "}
          <a href="Suggested-Tools">Suggested Tools</a>, or go to the <a href="./">home page</a>.
        </p>
      </article>
    )
  }
  FLNotFound.css = `
.fl-404-code {
  margin: 0;
  font-family: var(--headerFont);
  font-weight: 700;
  font-size: 0.9rem;
  letter-spacing: 0.08em;
  color: var(--gray);
}
.fl-404 h1 { margin-top: 0.25rem; }
.fl-404-search {
  font: inherit;
  font-weight: 600;
  padding: 0.55rem 1rem;
  border-radius: 0.5rem;
  border: 1px solid var(--dark);
  background: var(--dark);
  color: var(--light);
  cursor: pointer;
}
.fl-404-search:hover { background: var(--darkgray); }
.fl-404-guides { padding-left: 1.2rem; }
.fl-404-guides li { margin: 0.35rem 0; }
`
  FLNotFound.afterDOMLoaded = `
document.addEventListener("click", (e) => {
  const btn = e.target instanceof Element ? e.target.closest(".fl-404-search") : null
  if (!btn) return
  document.querySelector(".search > .search-button")?.click()
})
`
  return FLNotFound
}) satisfies QuartzComponentConstructor
