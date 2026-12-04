// FounderLabs content meta: the stock ContentMeta with the date removed, so only the
// reading time shows. Guides are living documents, so a "modified" date reads as a fake
// publish date (R2). Weekly bookmarks posts (bookmarks/YYYY-MM-DD) already say their
// date range in the title, so the date line only repeated it (round 3 P2).
import ContentMeta from "./ContentMeta"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"

export default (() => {
  const Stock = ContentMeta()
  const FLContentMeta: QuartzComponent = (props: QuartzComponentProps) =>
    Stock({ ...props, fileData: { ...props.fileData, dates: undefined } })
  FLContentMeta.css = Stock.css
  return FLContentMeta
}) satisfies QuartzComponentConstructor
