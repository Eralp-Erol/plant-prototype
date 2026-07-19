import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X, Check } from "lucide-react";
import {
  tokens,
  MONO_FONT,
  EASE_PRESS_IN,
  EASE_RELEASE,
  EASE_HOVER,
  EASE_MORPH,
} from "../theme";
import { stopAnd } from "./morph";

export { stopAnd };

// ---------------------------------------------------------------------------
// Small helpers
// ---------------------------------------------------------------------------
export function Mono({ children }) {
  return <span style={{ fontFamily: MONO_FONT }}>{children}</span>;
}

// Detects when a scroll region has more content below than fits, so we can
// keep a "there's more" hint visible instead of letting content silently
// end at an ambiguous edge.
export function useOverflowHint(ref) {
  const [overflowing, setOverflowing] = useState(false);
  useEffect(() => {
    function check() {
      if (!ref.current) return;
      setOverflowing(ref.current.scrollHeight - ref.current.clientHeight > 2);
    }
    check();
    const raf = requestAnimationFrame(check);
    window.addEventListener("resize", check);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", check);
    };
  }, [ref]);
  return overflowing;
}

// ---------------------------------------------------------------------------
// Soft press wobble (hover/press feedback) + optional elevation feedback
// ---------------------------------------------------------------------------
export function useWobble(pressScale = 0.98, elevationLevels = null) {
  const [state, setState] = useState("idle"); // idle | hover | pressed

  const handlers = {
    onMouseEnter: () => setState((s) => (s === "pressed" ? s : "hover")),
    onMouseLeave: () => setState("idle"),
    onMouseDown: () => setState("pressed"),
    onMouseUp: () => setState("hover"),
    onTouchStart: () => setState("pressed"),
    onTouchEnd: () => setState("idle"),
  };

  let scale = 1;
  let translateY = 0;
  let durationMs = 420;
  let ease = EASE_RELEASE;

  if (state === "hover") {
    scale = 1.01;
    translateY = -2;
    durationMs = 220;
    ease = EASE_HOVER;
  } else if (state === "pressed") {
    scale = pressScale;
    durationMs = 110;
    ease = EASE_PRESS_IN;
  }

  const style = {
    transform: `scale(${scale}) translateY(${translateY}px)`,
    transition: `transform ${durationMs}ms ${ease}, box-shadow ${durationMs}ms ${ease}`,
  };
  if (elevationLevels) style.boxShadow = elevationLevels[state];

  return { state, style, handlers };
}

// ---------------------------------------------------------------------------
// Avatar — round emoji tile, used for every plant reference across the app
// ---------------------------------------------------------------------------
export function Avatar({ emoji, size = 40, background = tokens.color.accentSoft }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        background,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: size * 0.5,
        flexShrink: 0,
      }}
    >
      {emoji}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Header / nav-bar icon button — the round 40px surface button used in the
// app header (Settings, Add) and reused as the back/close control on every
// pushed or presented screen.
// ---------------------------------------------------------------------------
export function HeaderIconButton({ icon, onClick, nodeRef, ariaLabel }) {
  const { style, handlers } = useWobble(0.92, {
    idle: "0 2px 6px rgba(0,0,0,0.10)",
    hover: "0 6px 16px rgba(0,0,0,0.14)",
    pressed: "0 1px 3px rgba(0,0,0,0.08)",
  });
  return (
    <div
      ref={nodeRef}
      {...handlers}
      onClick={stopAnd(onClick)}
      role="button"
      aria-label={ariaLabel}
      tabIndex={0}
      style={{
        ...style,
        width: 40,
        height: 40,
        borderRadius: 20,
        background: tokens.color.surface,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        flexShrink: 0,
      }}
    >
      {icon}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Generic top bar for pushed/presented screens: leading back or close
// control, centered title, optional trailing action (text link or icon).
// ---------------------------------------------------------------------------
export function TopBar({ leading = "back", title, onLeadingClick, trailing, nodeRef }) {
  const leadingIcon =
    leading === "back" ? (
      <ChevronLeft size={20} color={tokens.color.textPrimary} strokeWidth={2.25} />
    ) : leading === "close" ? (
      <X size={17} color={tokens.color.textPrimary} strokeWidth={2.25} />
    ) : null;

  return (
    <div
      style={{
        flexShrink: 0,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        paddingTop: 8,
        marginBottom: tokens.spacing.lg,
        minHeight: 40,
      }}
    >
      <div style={{ width: 40, display: "flex" }}>
        {leadingIcon && (
          <HeaderIconButton
            icon={leadingIcon}
            onClick={onLeadingClick}
            nodeRef={nodeRef}
            ariaLabel={leading === "back" ? "Back" : "Close"}
          />
        )}
      </div>
      <span
        style={{
          fontSize: 17,
          fontWeight: 700,
          color: tokens.color.textPrimary,
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
        }}
      >
        {title}
      </span>
      <div style={{ minWidth: 40, display: "flex", justifyContent: "flex-end" }}>
        {trailing}
      </div>
    </div>
  );
}

export function TextLink({ children, onClick, color = tokens.color.accent }) {
  return (
    <span
      onClick={stopAnd(onClick)}
      style={{
        fontSize: 15,
        fontWeight: 600,
        color,
        cursor: "pointer",
      }}
    >
      {children}
    </span>
  );
}

// ---------------------------------------------------------------------------
// Calm, equal-weight tile button — the same visual language as Home's
// Mark Watered / Snooze / Skip row, reused anywhere actions sit side by side.
// ---------------------------------------------------------------------------
export function ActionButton({ icon, label, sublabel, onClick, active = false }) {
  const { style, handlers } = useWobble(0.96, {
    idle: "0 1px 3px rgba(0,0,0,0.07), 0 1px 2px rgba(0,0,0,0.04)",
    hover: "0 6px 14px rgba(0,0,0,0.12)",
    pressed: "0 1px 2px rgba(0,0,0,0.05)",
  });

  return (
    <div
      onMouseEnter={handlers.onMouseEnter}
      onMouseLeave={handlers.onMouseLeave}
      onMouseDown={stopAnd(handlers.onMouseDown)}
      onMouseUp={stopAnd(handlers.onMouseUp)}
      onTouchStart={stopAnd(handlers.onTouchStart)}
      onTouchEnd={stopAnd(handlers.onTouchEnd)}
      onClick={stopAnd(onClick)}
      style={{
        ...style,
        flex: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 4,
        color: active ? tokens.color.accent : tokens.color.textPrimary,
        background: active ? tokens.color.accentSoft : tokens.color.neutralTint,
        padding: `${tokens.spacing.sm + 2}px ${tokens.spacing.xs}px`,
        borderRadius: tokens.actionRadius,
        cursor: "pointer",
        userSelect: "none",
        textAlign: "center",
      }}
    >
      {icon}
      <span style={{ fontSize: 13, fontWeight: 700 }}>{label}</span>
      {sublabel && (
        <span style={{ fontSize: 11, color: tokens.color.textSecondary, fontWeight: 500 }}>
          {sublabel}
        </span>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Primary full-width CTA — the solid green pill used to move flows forward
// (onboarding, add-plant, confirmations).
// ---------------------------------------------------------------------------
export function PrimaryButton({ children, onClick, disabled = false }) {
  const { style, handlers } = useWobble(0.98);
  return (
    <div
      {...(disabled ? {} : handlers)}
      onClick={disabled ? undefined : stopAnd(onClick)}
      style={{
        ...(disabled ? {} : style),
        width: "100%",
        boxSizing: "border-box",
        background: disabled ? tokens.color.accentMuted : tokens.color.accent,
        color: "#FFFFFF",
        fontSize: 16,
        fontWeight: 700,
        textAlign: "center",
        padding: "16px 20px",
        borderRadius: tokens.pillRadius,
        cursor: disabled ? "default" : "pointer",
        userSelect: "none",
      }}
    >
      {children}
    </div>
  );
}

export function SecondaryButton({ children, onClick }) {
  const { style, handlers } = useWobble(0.97, {
    idle: "0 1px 3px rgba(0,0,0,0.07), 0 1px 2px rgba(0,0,0,0.04)",
    hover: "0 6px 14px rgba(0,0,0,0.12)",
    pressed: "0 1px 2px rgba(0,0,0,0.05)",
  });
  return (
    <div
      {...handlers}
      onClick={stopAnd(onClick)}
      style={{
        ...style,
        width: "100%",
        boxSizing: "border-box",
        background: tokens.color.surface,
        color: tokens.color.textPrimary,
        fontSize: 15,
        fontWeight: 700,
        textAlign: "center",
        padding: "14px 20px",
        borderRadius: tokens.pillRadius,
        cursor: "pointer",
        userSelect: "none",
      }}
    >
      {children}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Card — the base white surface used throughout the app
// ---------------------------------------------------------------------------
export function Card({ children, style, onClick, tappable = false }) {
  return (
    <div
      onClick={onClick}
      style={{
        background: tokens.color.surface,
        borderRadius: tokens.radius,
        padding: tokens.cardPad,
        cursor: tappable ? "pointer" : "default",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export function SectionLabel({ children }) {
  return (
    <div
      style={{
        fontSize: 12,
        fontWeight: 700,
        color: tokens.color.textSecondary,
        textTransform: "uppercase",
        letterSpacing: 0.6,
        marginBottom: tokens.spacing.sm,
      }}
    >
      {children}
    </div>
  );
}

export function PillBadge({ children, tone = "neutral" }) {
  const toneStyles = {
    neutral: { background: tokens.color.neutralTint, color: tokens.color.textSecondary },
    accent: { background: tokens.color.accentSoft, color: tokens.color.accent },
    warning: { background: tokens.color.warningSoft, color: tokens.color.warning },
  }[tone];
  return (
    <span
      style={{
        display: "inline-block",
        fontSize: 12,
        fontWeight: 700,
        padding: "5px 11px",
        borderRadius: tokens.pillRadius,
        ...toneStyles,
      }}
    >
      {children}
    </span>
  );
}

// ---------------------------------------------------------------------------
// Row chevron affordance — plain list row with trailing chevron, used for
// nav-style rows (Settings entries, "Choose room", etc.)
// ---------------------------------------------------------------------------
export function ChevronRow({ label, value, placeholder, onClick, icon }) {
  const { style, handlers } = useWobble(0.985);
  return (
    <div
      {...handlers}
      onClick={stopAnd(onClick)}
      style={{
        ...style,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "16px 18px",
        background: tokens.color.surface,
        borderRadius: tokens.actionRadius,
        cursor: "pointer",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: tokens.spacing.sm, minWidth: 0 }}>
        {icon}
        <span
          style={{
            fontSize: 16,
            color: value ? tokens.color.textPrimary : tokens.color.textSecondary,
            fontWeight: value ? 600 : 400,
          }}
        >
          {value || placeholder || label}
        </span>
      </div>
      <ChevronRight size={18} color={tokens.color.textSecondary} strokeWidth={2} />
    </div>
  );
}

// ---------------------------------------------------------------------------
// Toggle switch — iOS-style on/off control (Settings, Add Plant flow)
// ---------------------------------------------------------------------------
export function Toggle({ on, onChange }) {
  return (
    <div
      onClick={stopAnd(() => onChange(!on))}
      style={{
        width: 51,
        height: 31,
        borderRadius: 16,
        background: on ? tokens.color.accent : "rgba(120,120,128,0.16)",
        padding: 2,
        boxSizing: "border-box",
        cursor: "pointer",
        transition: `background 200ms ${EASE_MORPH}`,
        flexShrink: 0,
      }}
    >
      <div
        style={{
          width: 27,
          height: 27,
          borderRadius: 14,
          background: "#FFFFFF",
          boxShadow: "0 3px 8px rgba(0,0,0,0.18)",
          transform: `translateX(${on ? 20 : 0}px)`,
          transition: `transform 200ms ${EASE_MORPH}`,
        }}
      />
    </div>
  );
}

// ---------------------------------------------------------------------------
// Selectable card — radio-style option with title/description and a
// checkmark when selected (Settings care pace, plant-type search results)
// ---------------------------------------------------------------------------
export function RadioCard({ title, description, selected, onClick }) {
  const { style, handlers } = useWobble(0.985);
  return (
    <div
      {...handlers}
      onClick={stopAnd(onClick)}
      style={{
        ...style,
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "space-between",
        gap: tokens.spacing.md,
        padding: "16px 18px",
        background: tokens.color.surface,
        borderRadius: tokens.actionRadius,
        border: `1.5px solid ${selected ? tokens.color.accent : tokens.color.hairline}`,
        cursor: "pointer",
      }}
    >
      <div style={{ minWidth: 0 }}>
        <div style={{ fontSize: 16, fontWeight: 700, color: tokens.color.textPrimary }}>{title}</div>
        {description && (
          <div style={{ fontSize: 13, color: tokens.color.textSecondary, marginTop: 3 }}>
            {description}
          </div>
        )}
      </div>
      {selected && (
        <Check size={19} color={tokens.color.accent} strokeWidth={2.75} style={{ flexShrink: 0, marginTop: 2 }} />
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Chip — small pill option used inside expandable choice cards
// ---------------------------------------------------------------------------
export function Chip({ label, selected, onClick }) {
  const { style, handlers } = useWobble(0.95);
  return (
    <div
      {...handlers}
      onClick={stopAnd(onClick)}
      style={{
        ...style,
        padding: "10px 16px",
        borderRadius: tokens.actionRadius,
        border: `1.5px solid ${selected ? tokens.color.accent : tokens.color.hairline}`,
        background: selected ? tokens.color.accentSoft : tokens.color.surface,
        color: selected ? tokens.color.accent : tokens.color.textPrimary,
        fontSize: 14.5,
        fontWeight: 700,
        cursor: "pointer",
        userSelect: "none",
        textAlign: "center",
      }}
    >
      {label}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Expandable choice card — collapsed summary row that opens into a chip
// picker in place (Light level / Humidity / Pot size in Add Plant flow)
// ---------------------------------------------------------------------------
export function ExpandableChoiceCard({
  label,
  helper,
  options,
  value,
  onChange,
  footer,
  disabled = false,
}) {
  const [open, setOpen] = useState(false);
  const selectedOption = options.find((o) => o.value === value);

  return (
    <div
      style={{
        background: tokens.color.surface,
        borderRadius: tokens.radius,
        padding: tokens.cardPad,
        opacity: disabled ? 0.5 : 1,
      }}
    >
      <div
        onClick={() => !disabled && setOpen((v) => !v)}
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          cursor: disabled ? "default" : "pointer",
        }}
      >
        <div style={{ minWidth: 0 }}>
          <div style={{ fontSize: 16, fontWeight: 700, color: tokens.color.textPrimary }}>{label}</div>
          <div style={{ fontSize: 13.5, color: tokens.color.textSecondary, marginTop: 2 }}>
            {selectedOption ? selectedOption.label : helper}
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
          {selectedOption && (
            <div
              style={{
                width: 22,
                height: 22,
                borderRadius: 11,
                background: tokens.color.accent,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Check size={13} color="#fff" strokeWidth={3} />
            </div>
          )}
          <ChevronRight
            size={18}
            color={tokens.color.textSecondary}
            strokeWidth={2}
            style={{
              transform: open ? "rotate(90deg)" : "rotate(0deg)",
              transition: `transform 220ms ${EASE_MORPH}`,
            }}
          />
        </div>
      </div>

      {open && !disabled && (
        <div
          style={{
            marginTop: tokens.spacing.md,
            paddingTop: tokens.spacing.md,
            borderTop: `1px solid ${tokens.color.hairline}`,
            display: "flex",
            flexWrap: "wrap",
            gap: tokens.spacing.sm,
          }}
        >
          {options.map((o) => (
            <Chip
              key={o.value}
              label={o.label}
              selected={o.value === value}
              onClick={() => {
                onChange(o.value);
                setOpen(false);
              }}
            />
          ))}
          {footer}
        </div>
      )}
    </div>
  );
}
