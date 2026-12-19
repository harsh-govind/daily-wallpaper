import type { FooterLine, TemplateRenderContext } from "@/types/templates/render";
import type { FooterLayout } from "@/types/wallpaper/layout";

export function renderFooter(
  layout: FooterLayout,
  lines: FooterLine[],
  context: TemplateRenderContext,
) {
  if (!context.showFooter || !lines.length) {
    return null;
  }

  const colors = {
    primary: context.palette.text,
    muted: context.palette.muted,
    accent: context.palette.accent,
  };

  return (
    <div
      key="footer"
      style={{
        position: "absolute",
        left: context.area.x,
        top: layout.y,
        width: context.area.width,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        lineHeight: 1,
      }}
    >
      {lines.slice(0, 2).map((line, index) => (
        <div
          key={line.text}
          style={{
            display: "flex",
            color: colors[line.tone],
            fontSize: index === 0 ? layout.primarySize : layout.secondarySize,
            fontWeight: index === 0 ? 600 : 400,
            marginTop: index === 0 ? 0 : layout.lineGap,
          }}
        >
          {line.text}
        </div>
      ))}
    </div>
  );
}

export function footerLineCount(lines: FooterLine[], context: TemplateRenderContext) {
  return context.showFooter ? Math.min(2, lines.length) : 0;
}
