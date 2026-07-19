// Shared design tokens for the Plant Nudge prototype. Extracted from the
// original HomeHeroStack screen so every new screen renders from the same
// palette, spacing, radii and elevation as the rest of the app.

export const tokens = {
  color: {
    background: "#F2F2F7",
    surface: "#FFFFFF",
    hairline: "#E3E3E8",
    textPrimary: "#1C1C1E",
    textSecondary: "#8E8E93",
    accent: "#2F9E5C",
    accentSoft: "#E7F5EC",
    accentMuted: "#A9C8B6",
    urgent: "#FF3B30",
    warning: "#B26A12",
    warningSoft: "rgba(255, 149, 0, 0.12)",
    water: "#0A84FF",
    neutralTint: "rgba(142, 142, 147, 0.10)",
  },
  radius: 22,
  actionRadius: 14,
  sheetRadius: 30,
  pillRadius: 999,
  cardPad: 20,
  spacing: { xs: 4, sm: 8, md: 12, lg: 16, xl: 20 },
};

export const FONT =
  '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", Roboto, sans-serif';
export const MONO_FONT =
  'ui-monospace, "SF Mono", "SFMono-Regular", Menlo, Consolas, monospace';
export const FRAME_MAX_WIDTH = 390;

export const EASE_PRESS_IN = "cubic-bezier(0.32, 0, 0.67, 0)";
export const EASE_RELEASE = "cubic-bezier(0.34, 1.56, 0.64, 1)";
export const EASE_HOVER = "cubic-bezier(0.22, 1, 0.36, 1)";
export const EASE_MORPH = "cubic-bezier(0.22, 1, 0.36, 1)";

export const ELEVATION = {
  header: {
    idle: "0 2px 6px rgba(0,0,0,0.10)",
    hover: "0 6px 16px rgba(0,0,0,0.14)",
    pressed: "0 1px 3px rgba(0,0,0,0.08)",
  },
  action: {
    idle: "0 1px 3px rgba(0,0,0,0.07), 0 1px 2px rgba(0,0,0,0.04)",
    hover: "0 6px 14px rgba(0,0,0,0.12)",
    pressed: "0 1px 2px rgba(0,0,0,0.05)",
  },
  hero: {
    idle: "0 14px 32px rgba(0,0,0,0.14), 0 3px 8px rgba(0,0,0,0.06)",
    hover: "0 18px 40px rgba(0,0,0,0.16), 0 4px 10px rgba(0,0,0,0.08)",
    pressed: "0 8px 18px rgba(0,0,0,0.10)",
  },
  upcoming: {
    idle: "0 2px 6px rgba(0,0,0,0.08)",
    hover: "0 4px 10px rgba(0,0,0,0.10)",
    pressed: "0 1px 3px rgba(0,0,0,0.07)",
  },
  sheet: "0 30px 70px rgba(0,0,0,0.32), 0 8px 20px rgba(0,0,0,0.14)",
};
