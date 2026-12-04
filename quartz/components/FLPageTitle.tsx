// FounderLabs page title: small "FL" mark + one-line name (D11).
// The mark is path outlines (no font dependency) and follows the site theme.
import { pathToRoot } from "../util/path"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { classNames } from "../util/lang"

export const FLMark = ({ size = 24 }: { size?: number }) => (
  <svg class="fl-mark" width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
    <rect class="fl-mark-bg" width="32" height="32" rx="7" />
    <path
      class="fl-mark-fg"
      d="M6.5 8h9.5v3.5h-5.5v3h4.5v3.25h-4.5V24h-4zM17.5 8h4v12.5h5.5V24h-9.5z"
    />
  </svg>
)

const FLPageTitle: QuartzComponent = ({ fileData, cfg, displayClass }: QuartzComponentProps) => {
  const baseDir = pathToRoot(fileData.slug!)
  return (
    <h2 class={classNames(displayClass, "page-title")}>
      <a href={baseDir} aria-label={`${cfg.pageTitle}, home`}>
        <FLMark />
        <span class="page-title-text">{cfg.pageTitle}</span>
      </a>
    </h2>
  )
}

FLPageTitle.css = `
.page-title {
  margin: 0;
  font-family: var(--titleFont);
  font-size: 1.2rem;
  line-height: 1.2;
  letter-spacing: -0.02em;
  white-space: nowrap;
}
.page-title > a {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--dark);
  font-weight: 700;
  text-decoration: none;
  background: none;
}
.page-title > a:hover { color: var(--dark); }
.page-title .fl-mark { flex: none; }
.fl-mark-bg { fill: var(--dark); }
.fl-mark-fg { fill: var(--light); }
`

export default (() => FLPageTitle) satisfies QuartzComponentConstructor
