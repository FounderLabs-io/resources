// FounderLabs footer (D14): wordmark + founderlabs.io link + RSS, replacing
// the stock "Created with Quartz" credit. Full contrast, no opacity tricks.
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { FLMark } from "./FLPageTitle"

interface Options {
  links: Record<string, string>
}

export default ((opts?: Options) => {
  const FLFooter: QuartzComponent = ({ displayClass }: QuartzComponentProps) => {
    const year = new Date().getFullYear()
    const links = Object.entries(opts?.links ?? {})
    return (
      <footer class={`fl-footer ${displayClass ?? ""}`}>
        <a class="fl-footer-brand" href="https://founderlabs.io">
          <FLMark size={20} />
          <span>FounderLabs</span>
        </a>
        <ul class="fl-footer-links">
          <li>
            <a href="https://founderlabs.io">founderlabs.io</a>
          </li>
          {links.map(([text, link]) => (
            <li>
              <a href={link}>{text}</a>
            </li>
          ))}
          <li>
            <a href="/index.xml">RSS</a>
          </li>
        </ul>
        <p class="fl-footer-copy">© {year} FounderLabs</p>
      </footer>
    )
  }

  FLFooter.css = `
.fl-footer {
  margin: 3rem 0 4rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--lightgray);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem 1.5rem;
  font-size: 17px; /* same as .center, so the 68ch max-width in custom.scss equals the article measure */
  color: var(--gray);
}
.fl-footer a { font-weight: 500; text-decoration: none; background: none; padding: 0; }
.fl-footer-brand {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-family: var(--titleFont);
  font-weight: 700 !important;
  font-size: 1rem;
  letter-spacing: -0.02em;
  color: var(--dark) !important;
}
.fl-footer-links {
  list-style: none;
  font-size: 0.9rem;
  margin: 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 1.25rem;
}
.fl-footer-links a { color: var(--gray); }
.fl-footer-links a:hover { color: var(--secondary); }
.fl-footer-copy { margin: 0; width: 100%; color: var(--gray); font-size: 0.85rem; }
`
  return FLFooter
}) satisfies QuartzComponentConstructor
