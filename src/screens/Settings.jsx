import { useState } from "react";
import { tokens } from "../theme";
import { ScreenFrame } from "../shared/ScreenFrame";
import { TopBar, Card, SectionLabel, Toggle, RadioCard, TextLink, Mono } from "../shared/ui";

const CARE_PACE = [
  { value: "relaxed", title: "Relaxed", description: "Fewer grouped windows, less frequent nudging." },
  { value: "balanced", title: "Balanced", description: "Default behavior." },
  { value: "attentive", title: "Attentive", description: "More frequent check-ins." },
];

export default function Settings({ onBack }) {
  const [nudgesOn, setNudgesOn] = useState(true);
  const [pace, setPace] = useState("balanced");

  return (
    <ScreenFrame topBar={<TopBar leading="back" title="Settings" onLeadingClick={onBack} />}>
      <SectionLabel>Notifications</SectionLabel>
      <div style={{ fontSize: 13.5, color: tokens.color.textSecondary, marginBottom: tokens.spacing.md, lineHeight: 1.4 }}>
        Turn care window nudges on or off. If iOS blocks them, Settings is the repair path.
      </div>
      <Card style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: tokens.spacing.md }}>
        <div style={{ minWidth: 0 }}>
          <div style={{ fontSize: 16, fontWeight: 700, color: tokens.color.textPrimary }}>Care window nudges</div>
          <div style={{ fontSize: 13, color: tokens.color.textSecondary, marginTop: 3, lineHeight: 1.4 }}>
            Plant Nudge can send a nudge when a care window is ready.
          </div>
        </div>
        <Toggle on={nudgesOn} onChange={setNudgesOn} />
      </Card>

      <div style={{ height: tokens.spacing.xl }} />

      <SectionLabel>Care rhythm</SectionLabel>
      <div style={{ fontSize: 13.5, color: tokens.color.textSecondary, marginBottom: tokens.spacing.md, lineHeight: 1.4 }}>
        Set the defaults Plant Nudge uses for care window check-ins and Snooze actions.
      </div>

      <Card>
        <div style={{ fontSize: 16, fontWeight: 700, color: tokens.color.textPrimary }}>Default check-in time</div>
        <div style={{ fontSize: 13, color: tokens.color.textSecondary, marginTop: 3, lineHeight: 1.4 }}>
          Care window nudges use this time unless a selected window has its own.
        </div>
        <div
          style={{
            marginTop: tokens.spacing.md,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "14px 16px",
            border: `1px solid ${tokens.color.hairline}`,
            borderRadius: tokens.actionRadius,
          }}
        >
          <div>
            <div style={{ fontSize: 12, color: tokens.color.textSecondary }}>Check-in</div>
            <div style={{ fontSize: 17, fontWeight: 700, color: tokens.color.textPrimary, marginTop: 2 }}>
              <Mono>09:00</Mono>
            </div>
            <div style={{ fontSize: 12, color: tokens.color.textSecondary, marginTop: 2 }}>Custom exact time</div>
          </div>
          <TextLink>Edit</TextLink>
        </div>
      </Card>

      <div style={{ height: tokens.spacing.md }} />

      <Card>
        <div style={{ fontSize: 16, fontWeight: 700, color: tokens.color.textPrimary }}>Care pace</div>
        <div style={{ fontSize: 13, color: tokens.color.textSecondary, marginTop: 3, marginBottom: tokens.spacing.md }}>
          Choose how often Plant Nudge groups checks.
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: tokens.spacing.sm }}>
          {CARE_PACE.map((p) => (
            <RadioCard
              key={p.value}
              title={p.title}
              description={p.description}
              selected={pace === p.value}
              onClick={() => setPace(p.value)}
            />
          ))}
        </div>
      </Card>

      <div style={{ height: tokens.spacing.xl }} />
    </ScreenFrame>
  );
}
