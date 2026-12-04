// FounderLabs skip link (R13). FLSkipLink goes first in the left sidebar, so it is
// the first tab stop on every page. FLMainAnchor goes first in beforeBody (top of
// the reading column) and is the focus target, so no core component needs an id.
import { QuartzComponent, QuartzComponentConstructor } from "./types"

export const MAIN_ID = "fl-main"

export const FLSkipLink = (() => {
  const C: QuartzComponent = () => (
    <a class="fl-skip-link" href={`#${MAIN_ID}`}>
      Skip to content
    </a>
  )
  C.css = `
.fl-skip-link {
  position: fixed;
  top: 0.5rem;
  left: 0.5rem;
  z-index: 1000;
  padding: 0.5rem 0.9rem;
  border-radius: 0.5rem;
  background: var(--dark);
  color: var(--light) !important;
  font-weight: 600;
  text-decoration: none;
  transform: translateY(-200%);
}
.fl-skip-link:focus,
.fl-skip-link:focus-visible {
  transform: none;
}
`
  // Focus the anchor directly: works with the SPA router and with the 404 page's
  // <base href="/">, where a bare "#fl-main" would resolve to the home page.
  C.afterDOMLoaded = `
document.addEventListener("click", (e) => {
  const a = e.target instanceof Element ? e.target.closest(".fl-skip-link") : null
  if (!a) return
  const main = document.getElementById("${MAIN_ID}")
  if (!main) return
  e.preventDefault()
  e.stopPropagation()
  main.focus({ preventScroll: true })
  main.scrollIntoView({ block: "start" })
}, true)
`
  return C
}) satisfies QuartzComponentConstructor

export const FLMainAnchor = (() => {
  const C: QuartzComponent = () => <span id={MAIN_ID} class="fl-main-anchor" tabIndex={-1}></span>
  C.css = `
.fl-main-anchor { display: block; height: 0; outline: none; }
`
  return C
}) satisfies QuartzComponentConstructor
