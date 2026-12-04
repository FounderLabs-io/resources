# Quartz core patches

Edits to Quartz core files (outside `quartz.config.ts`, `quartz.layout.ts`, `quartz/styles/custom.scss`, `quartz/static/` and new `quartz/components/FL*.tsx`). Re-apply after a Quartz upgrade.

| # | File | Line | Change | Reason |
|---|---|---|---|---|
| 1 | `quartz/components/scripts/explorer.inline.ts` | 227 | `activeElement.scrollIntoView({ behavior: "smooth" })` → `explorerUl.scrollTop += activeElement.getBoundingClientRect().top - explorerUl.getBoundingClientRect().top - explorerUl.clientHeight / 3` | `scrollIntoView` scrolled the whole window on a fresh visit, so deep links landed mid-page (audit P0, D4). The new line scrolls only the Explorer list. |

Not core patches, but worth knowing:
- `data-cfasync="false"` on the head scripts, canonical link, og:url and the `og:image:type` MIME fix are done by wrapping the stock Head in `quartz/components/FLHead.tsx`, so `Head.tsx` is untouched.
- `/robots.txt` is copied to the site root by a small inline emitter in `quartz.config.ts` (the Static emitter only writes to `/static/`).
- Round 2 (no new core patches): the branded 404 is a `FLNotFoundPage` emitter in `quartz.config.ts` (a copy of the stock `NotFoundPage` with the site sidebar and the `FLNotFound` body), replacing `Plugin.NotFoundPage()`. `FLHead` adds `<base href="/">` on the 404 page only, so its relative links work at any path; the SPA router drops it on the next navigation (it swaps non-persisted head nodes). `FLContentMeta` wraps the stock `ContentMeta` to drop the date on evergreen pages. `FLSkipLink`/`FLMainAnchor` add the skip link without an id on any core component. The `text-wrap: pretty` from `base.scss` is overridden in `custom.scss`, not edited.
- Round 3 (no new core patches): the reader-mode button is gone from every layout and the search box has a fixed 13.75rem width (custom.scss overrides the Flex inline `flex-grow`), so the toolbar is the same on content, list and 404 pages. The footer gets the article's 68ch measure and the R7 centering (FLFooter sets its font-size to 17px so `ch` matches). Short pages: custom.scss sets the desktop/tablet `grid-template-rows` so the empty grid-center row is the `1fr` spacer in a `min-height: 100dvh` grid (`.center` auto-places into row 1), which pins the footer to the bottom instead of splitting the spare height above it. `FLContentMeta` now drops the date on every page, week posts included.
