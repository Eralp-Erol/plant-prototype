import { useState } from "react";
import { Droplet, Clock, SkipForward } from "lucide-react";
import { tokens } from "../theme";
import { ScreenFrame } from "../shared/ScreenFrame";
import { TopBar, Card, SectionLabel, PillBadge, Avatar, TextLink, Mono, useWobble, stopAnd } from "../shared/ui";
import { CARE_WINDOW, PLANTS } from "../data/plants";

function WindowActionCard({ icon, title, sublabel, selected, onClick }) {
  const { style, handlers } = useWobble(0.96, {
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
        flex: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 4,
        textAlign: "center",
        padding: "16px 8px",
        borderRadius: tokens.actionRadius,
        border: `1.5px solid ${selected ? tokens.color.accent : tokens.color.hairline}`,
        background: selected ? tokens.color.accentSoft : tokens.color.surface,
        cursor: "pointer",
      }}
    >
      {icon}
      <span style={{ fontSize: 15, fontWeight: 700, color: selected ? tokens.color.accent : tokens.color.textPrimary }}>
        {title}
      </span>
      <span style={{ fontSize: 11.5, color: tokens.color.textSecondary }}>{sublabel}</span>
    </div>
  );
}

export default function CareWindowSheet({ plant, groupedWith = [], onClose }) {
  const [action, setAction] = useState(null);
  const [checkInTime, setCheckInTime] = useState(CARE_WINDOW.checkInTime);

  const windowPlants = [plant, ...groupedWith.map((id) => PLANTS.find((p) => p.id === id)).filter(Boolean)];

  return (
    <ScreenFrame topBar={<TopBar leading="close" title="Care Window" onLeadingClick={onClose} />}>
      <Card>
        <PillBadge>{CARE_WINDOW.label}</PillBadge>
        <div style={{ fontSize: 24, fontWeight: 800, color: tokens.color.textPrimary, marginTop: tokens.spacing.sm, letterSpacing: -0.3 }}>
          {CARE_WINDOW.label}
        </div>
        <div style={{ fontSize: 14, color: tokens.color.textSecondary, marginTop: 4 }}>
          <Mono>{CARE_WINDOW.range}</Mono>
        </div>
        <div style={{ fontSize: 14, color: tokens.color.textSecondary, marginTop: 2 }}>
          Nudge <Mono>{CARE_WINDOW.nudgeDate}</Mono> around <Mono>{checkInTime}</Mono>
        </div>

        <div style={{ display: "flex", gap: tokens.spacing.sm, marginTop: tokens.spacing.lg }}>
          <WindowActionCard
            icon={<Droplet size={18} color={action === "watered" ? tokens.color.accent : tokens.color.textPrimary} strokeWidth={2} />}
            title="Watered"
            sublabel={action === "watered" ? "Logged" : "Mark done"}
            selected={action === "watered"}
            onClick={() => setAction("watered")}
          />
          <WindowActionCard
            icon={<Clock size={18} color={action === "snooze" ? tokens.color.accent : tokens.color.textPrimary} strokeWidth={2} />}
            title="Snooze"
            sublabel="Until Jul 29"
            selected={action === "snooze"}
            onClick={() => setAction("snooze")}
          />
          <WindowActionCard
            icon={<SkipForward size={18} color={action === "skip" ? tokens.color.accent : tokens.color.textPrimary} strokeWidth={2} />}
            title="Skip"
            sublabel="Est. Jul 27"
            selected={action === "skip"}
            onClick={() => setAction("skip")}
          />
        </div>
      </Card>

      <div style={{ height: tokens.spacing.xl }} />
      <SectionLabel>Why grouped</SectionLabel>
      <div
        style={{
          background: tokens.color.neutralTint,
          borderRadius: tokens.radius,
          padding: tokens.cardPad,
          fontSize: 14.5,
          color: tokens.color.textSecondary,
          lineHeight: 1.5,
        }}
      >
        {windowPlants.length > 1 ? CARE_WINDOW.whyGrouped : "This plant is checked on its own for now — nothing else is close enough in timing to group with it."}
      </div>

      <div style={{ height: tokens.spacing.xl }} />
      <SectionLabel>Plants in this window</SectionLabel>
      <Card style={{ padding: 0 }}>
        {windowPlants.map((p, i) => (
          <div
            key={p.id}
            style={{
              display: "flex",
              alignItems: "center",
              gap: tokens.spacing.md,
              padding: "14px 18px",
              borderTop: i === 0 ? "none" : `1px solid ${tokens.color.hairline}`,
            }}
          >
            <Avatar emoji={p.emoji} size={40} />
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: 15, fontWeight: 700, color: tokens.color.textPrimary }}>{p.name}</div>
              <div style={{ fontSize: 12.5, color: tokens.color.textSecondary }}>{p.species}</div>
            </div>
          </div>
        ))}
      </Card>

      <div style={{ height: tokens.spacing.xl }} />
      <SectionLabel>Check-in time</SectionLabel>
      <div style={{ fontSize: 13.5, color: tokens.color.textSecondary, marginBottom: tokens.spacing.md }}>
        Change when this window nudges you.
      </div>
      <Card style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <div style={{ fontSize: 12, color: tokens.color.textSecondary }}>Check-in</div>
          <div style={{ fontSize: 17, fontWeight: 700, color: tokens.color.textPrimary, marginTop: 2 }}>
            <Mono>{checkInTime}</Mono>
          </div>
          <div style={{ fontSize: 12, color: tokens.color.textSecondary, marginTop: 2 }}>Custom exact time</div>
        </div>
        <TextLink onClick={() => setCheckInTime((t) => (t === "09:00" ? "18:30" : "09:00"))}>Edit</TextLink>
      </Card>
      <div style={{ fontSize: 12.5, color: tokens.color.textSecondary, marginTop: tokens.spacing.sm }}>
        Applies to this window only.
      </div>

      <div style={{ height: tokens.spacing.xl }} />
    </ScreenFrame>
  );
}
