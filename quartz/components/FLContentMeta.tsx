// FounderLabs content meta (R2): the stock ContentMeta, minus the date on
// evergreen pages. Guides are living documents, so a "modified" date reads as
// a fake publish date. Weekly bookmarks posts (bookmarks/YYYY-MM-DD) keep it.
import ContentMeta from "./ContentMeta"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"

export const isDatedPost = (slug: string) => /^bookmarks\/\d{4}-\d{2}-\d{2}$/.test(slug)

export default (() => {
  const Stock = ContentMeta()
  const FLContentMeta: QuartzComponent = (props: QuartzComponentProps) => {
    if (isDatedPost(props.fileData.slug ?? "")) return Stock(props)
    return Stock({ ...props, fileData: { ...props.fileData, dates: undefined } })
  }
  FLContentMeta.css = Stock.css
  return FLContentMeta
}) satisfies QuartzComponentConstructor
