import { useState } from "react";
import { Home as HomeIcon, Sun, Droplet, Check, ArrowRight, SlidersHorizontal } from "lucide-react";
import { tokens } from "../theme";
import { ScreenFrame } from "../shared/ScreenFrame";
import { TopBar, TextLink, PrimaryButton, Avatar, PillBadge, Mono } from "../shared/ui";

// ---------------------------------------------------------------------------
// Onboarding — three slides told entirely through miniature versions of the
// app's own components (a plant-profile card, a grouped-checks card, a
// care-window estimate card), rather than a literal illustration, so the
// walkthrough already looks like the product it's introducing.
// ---------------------------------------------------------------------------

function InfoRow({ icon, label, value, last }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "10px 0",
        borderBottom: last ? "none" : `1px solid ${tokens.color.hairline}`,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        {icon}
        <span style={{ fontSize: 12.5, color: tokens.color.textSecondary }}>{label}</span>
      </div>
      <span style={{ fontSize: 13.5, fontWeight: 700, color: tokens.color.textPrimary }}>{value}</span>
    </div>
  );
}

function ProfileCardIllustration() {
  return (
    <div
      style={{
        background: tokens.color.surface,
        borderRadius: tokens.radius,
        padding: tokens.cardPad,
        boxShadow: "0 14px 32px rgba(0,0,0,0.10), 0 3px 8px rgba(0,0,0,0.05)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: tokens.spacing.md }}>
        <Avatar emoji="🍀" size={52} />
        <div>
          <div style={{ fontSize: 17, fontWeight: 700, color: tokens.color.textPrimary }}>Pilea</div>
          <div style={{ fontSize: 12.5, color: tokens.color.textSecondary }}>Chinese Money Plant</div>
        </div>
      </div>
      <div style={{ marginTop: tokens.spacing.sm }}>
        <InfoRow icon={<HomeIcon size={13} color={tokens.color.textSecondary} strokeWidth={2} />} label="Room" value="Living Room" />
        <InfoRow icon={<Sun size={13} color={tokens.color.textSecondary} strokeWidth={2} />} label="Light" value="Bright, indirect" />
        <InfoRow icon={<Droplet size={13} color={tokens.color.textSecondary} strokeWidth={2} />} label="Water" value="Top inch dry" last />
      </div>
    </div>
  );
}

function GroupRow({ emoji, name, sub, checked }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: tokens.spacing.sm, padding: "7px 0" }}>
      <Avatar emoji={emoji} size={32} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 13.5, fontWeight: 700, color: tokens.color.textPrimary }}>{name}</div>
        <div style={{ fontSize: 11.5, color: tokens.color.textSecondary }}>{sub}</div>
      </div>
      <div
        style={{
          width: 20,
          height: 20,
          borderRadius: 10,
          flexShrink: 0,
          background: checked ? tokens.color.accent : "transparent",
          border: checked ? "none" : `1.5px solid ${tokens.color.hairline}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {checked && <Check size={12} color="#fff" strokeWidth={3} />}
      </div>
    </div>
  );
}

function GroupedCardIllustration() {
  return (
    <div
      style={{
        background: tokens.color.surface,
        borderRadius: tokens.radius,
        padding: tokens.cardPad,
        boxShadow: "0 14px 32px rgba(0,0,0,0.10), 0 3px 8px rgba(0,0,0,0.05)",
      }}
    >
      <div style={{ fontSize: 12, fontWeight: 700, color: tokens.color.accent }}>Current window</div>
      <div style={{ fontSize: 12, color: tokens.color.textSecondary, marginTop: 1 }}>
        Today <Mono>–</Mono> <Mono>3</Mono> days
      </div>
      <div style={{ marginTop: tokens.spacing.sm }}>
        <GroupRow emoji="🍀" name="Pilea" sub="Water · Today" checked />
        <GroupRow emoji="🌿" name="Boston Fern" sub="Light check · Tomorrow" checked />
        <GroupRow emoji="🐍" name="Snake Plant" sub="Water · In 2 days" checked={false} />
      </div>
      <div style={{ marginTop: tokens.spacing.sm }}>
        <PillBadge tone="accent">🌿 3 checks grouped</PillBadge>
      </div>
    </div>
  );
}

function EstimateCardIllustration() {
  return (
    <div
      style={{
        background: tokens.color.surface,
        borderRadius: tokens.radius,
        padding: tokens.cardPad,
        boxShadow: "0 14px 32px rgba(0,0,0,0.10), 0 3px 8px rgba(0,0,0,0.05)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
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
        <span style={{ fontSize: 12.5, fontWeight: 700, color: tokens.color.accent }}>Care window completed</span>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: tokens.spacing.sm, marginTop: tokens.spacing.md }}>
        <Avatar emoji="🍀" size={44} />
        <ArrowRight size={16} color={tokens.color.textSecondary} strokeWidth={2} />
        <div
          style={{
            flex: 1,
            background: tokens.color.accentSoft,
            borderRadius: tokens.actionRadius,
            padding: "10px 14px",
          }}
        >
          <div style={{ fontSize: 11, fontWeight: 700, color: tokens.color.accent, textTransform: "uppercase", letterSpacing: 0.4 }}>
            Next window
          </div>
          <div style={{ fontSize: 15, fontWeight: 700, color: tokens.color.textPrimary }}>
            <Mono>5–7 days</Mono>
          </div>
        </div>
      </div>

      <div style={{ marginTop: tokens.spacing.md, display: "flex", alignItems: "center", gap: 8 }}>
        <SlidersHorizontal size={13} color={tokens.color.textSecondary} strokeWidth={2} />
        <span style={{ fontSize: 11.5, color: tokens.color.textSecondary }}>Adjusted for this plant's recent rhythm</span>
      </div>
      <div
        style={{
          marginTop: tokens.spacing.sm,
          height: 6,
          borderRadius: 3,
          background: tokens.color.hairline,
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            width: "62%",
            borderRadius: 3,
            background: tokens.color.accent,
          }}
        />
      </div>
    </div>
  );
}

const SLIDES = [
  {
    illustration: ProfileCardIllustration,
    heading: "Plant care, grouped for you.",
    body: "Add your plants and a little about their environment. Plant Nudge estimates useful Care Windows and groups nearby checks into calmer nudges.",
    cta: "Get started",
  },
  {
    illustration: GroupedCardIllustration,
    heading: "Care windows, not plant alarms",
    body: "Nearby checks can share one calm window, so plant care feels grouped instead of scattered.",
    cta: "Continue",
  },
  {
    illustration: EstimateCardIllustration,
    heading: "Ready for a first estimate",
    body: "Choose a plant, add its room and light, and Plant Nudge will place it into your home rhythm.",
    cta: "Add First Plant",
  },
];

export default function Onboarding({ onFinish }) {
  const [step, setStep] = useState(0);
  const slide = SLIDES[step];
  const Illustration = slide.illustration;

  return (
    <ScreenFrame
      topBar={
        <TopBar
          leading={step > 0 ? "back" : null}
          title=""
          onLeadingClick={() => setStep((s) => Math.max(0, s - 1))}
          trailing={<TextLink onClick={() => onFinish(false)}>Skip</TextLink>}
        />
      }
      footer={
        <>
          <div style={{ display: "flex", justifyContent: "center", gap: 7, marginBottom: tokens.spacing.lg }}>
            {SLIDES.map((_, i) => (
              <div
                key={i}
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: 4,
                  background: i === step ? tokens.color.accent : tokens.color.hairline,
                }}
              />
            ))}
          </div>
          <PrimaryButton
            onClick={() => {
              if (step < SLIDES.length - 1) setStep((s) => s + 1);
              else onFinish(true);
            }}
          >
            {slide.cta}
          </PrimaryButton>
        </>
      }
    >
      <div style={{ paddingTop: tokens.spacing.xl }}>
        <Illustration />
      </div>

      <div style={{ marginTop: 40 }}>
        <div style={{ fontSize: 26, fontWeight: 800, color: tokens.color.textPrimary, letterSpacing: -0.3 }}>
          {slide.heading}
        </div>
        <div style={{ fontSize: 15.5, color: tokens.color.textSecondary, marginTop: tokens.spacing.sm, lineHeight: 1.45 }}>
          {slide.body}
        </div>
      </div>
    </ScreenFrame>
  );
}
