import { tokens, FONT } from "../theme";

// Standard full-height screen shell used by every pushed/presented screen:
// fixed top bar, scrollable body, optional fixed footer (usually a
// PrimaryButton). Mirrors the padding rhythm of the original Home screen so
// new screens sit flush with the rest of the app.
export function ScreenFrame({ topBar, children, footer, contentStyle, background = tokens.color.background }) {
  return (
    <div
      style={{
        background,
        height: "100%",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        fontFamily: FONT,
        paddingTop: 24,
        paddingLeft: tokens.spacing.lg,
        paddingRight: tokens.spacing.lg,
      }}
    >
      {topBar}
      <div style={{ flex: 1, minHeight: 0, overflowY: "auto", ...contentStyle }}>{children}</div>
      {footer && (
        <div style={{ flexShrink: 0, paddingTop: tokens.spacing.md, paddingBottom: tokens.spacing.lg }}>
          {footer}
        </div>
      )}
    </div>
  );
}
