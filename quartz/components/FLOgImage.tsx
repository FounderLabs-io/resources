// FounderLabs social card (D8): the stock template recoloured to the brand
// tokens and set in Bricolage Grotesque (title) + Inter (body). Satori subset of CSS only.
import { SocialImageOptions } from "../util/og"
import { getFontSpecificationName } from "../util/theme"

export const flOgImage: SocialImageOptions["imageStructure"] = ({
  cfg,
  userOpts,
  title,
  description,
  iconBase64,
}) => {
  const c = cfg.theme.colors[userOpts.colorScheme]
  const headerFont = getFontSpecificationName(cfg.theme.typography.header)
  const bodyFont = getFontSpecificationName(cfg.theme.typography.body)
  const long = title.length > 40
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        width: "100%",
        backgroundColor: c.light,
        padding: "64px 72px",
        fontFamily: bodyFont,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
        {iconBase64 && <img src={iconBase64} width={48} height={48} style={{ borderRadius: 10 }} />}
        <div
          style={{
            display: "flex",
            fontFamily: headerFont,
            fontWeight: 700,
            fontSize: 30,
            letterSpacing: -0.6,
            color: c.dark,
          }}
        >
          {cfg.pageTitle}
        </div>
      </div>
      <div style={{ display: "flex", marginTop: "56px" }}>
        <h1
          style={{
            margin: 0,
            fontFamily: headerFont,
            fontWeight: 700,
            fontSize: long ? 60 : 72,
            lineHeight: 1.1,
            letterSpacing: long ? -1.5 : -2,
            color: c.dark,
            display: "-webkit-box",
            WebkitBoxOrient: "vertical",
            WebkitLineClamp: 2,
            overflow: "hidden",
          }}
        >
          {title}
        </h1>
      </div>
      <div style={{ display: "flex", flex: 1, marginTop: "28px" }}>
        <p
          style={{
            margin: 0,
            fontSize: 30,
            lineHeight: 1.45,
            color: c.gray,
            display: "-webkit-box",
            WebkitBoxOrient: "vertical",
            WebkitLineClamp: 3,
            overflow: "hidden",
          }}
        >
          {description}
        </p>
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          paddingTop: "24px",
          borderTop: `2px solid ${c.lightgray}`,
          fontSize: 26,
          color: c.gray,
        }}
      >
        <div style={{ display: "flex" }}>{cfg.baseUrl}</div>
        <div style={{ display: "flex", width: 96, height: 8, borderRadius: 4, backgroundColor: c.secondary }} />
      </div>
    </div>
  )
}
