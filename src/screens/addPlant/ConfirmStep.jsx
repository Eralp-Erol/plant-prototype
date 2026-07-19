import { Check, Clock } from "lucide-react";
import { tokens } from "../../theme";
import { Card, Avatar, Mono } from "../../shared/ui";
import { CARE_WINDOW } from "../../data/plants";

export default function ConfirmStep({ plant, nickname, setNickname, alreadyHasPlants }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: tokens.spacing.lg, alignItems: "stretch" }}>
      <Card>
        <div style={{ display: "flex", alignItems: "center", gap: tokens.spacing.md }}>
          <Avatar emoji={plant.emoji} size={52} />
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: 17, fontWeight: 700, color: tokens.color.textPrimary }}>{plant.name}</div>
            <div style={{ fontSize: 13, fontStyle: "italic", color: tokens.color.textSecondary }}>{plant.species}</div>
          </div>
        </div>

        <div style={{ fontSize: 13, fontWeight: 700, color: tokens.color.textSecondary, marginTop: tokens.spacing.lg }}>
          Give it a nickname — optional
        </div>
        <input
          value={nickname}
          onChange={(e) => setNickname(e.target.value)}
          placeholder="My Plant Kitchen"
          style={{
            width: "100%",
            boxSizing: "border-box",
            marginTop: 8,
            padding: "13px 14px",
            borderRadius: tokens.actionRadius,
            border: `1px solid ${tokens.color.hairline}`,
            background: tokens.color.background,
            fontSize: 15,
            color: tokens.color.textPrimary,
            fontFamily: "inherit",
            outline: "none",
          }}
        />
      </Card>

      <div style={{ textAlign: "center" }}>
        <div
          style={{
            width: 64,
            height: 64,
            borderRadius: 32,
            background: tokens.color.accent,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: tokens.spacing.md,
          }}
        >
          <Check size={30} color="#fff" strokeWidth={3} />
        </div>
        <div style={{ fontSize: 23, fontWeight: 800, color: tokens.color.textPrimary, letterSpacing: -0.3 }}>
          Added to your rhythm
        </div>
        <div style={{ fontSize: 14.5, color: tokens.color.textSecondary, marginTop: tokens.spacing.sm, lineHeight: 1.5 }}>
          {plant.name} joins your home rhythm. First check around{" "}
          <Mono>{CARE_WINDOW.range}</Mono>
          {alreadyHasPlants
            ? " — we'll group it with other plants when the timing lines up."
            : " — we'll group it with other plants when the timing lines up."}
        </div>
      </div>

      <Card style={{ background: tokens.color.neutralTint }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              width: 34,
              height: 34,
              borderRadius: 12,
              background: tokens.color.accentSoft,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <Clock size={16} color={tokens.color.accent} strokeWidth={2.25} />
          </div>
          <div>
            <div style={{ fontSize: 12, color: tokens.color.textSecondary }}>Care Window</div>
            <div style={{ fontSize: 16, fontWeight: 700, color: tokens.color.textPrimary }}>
              <Mono>{CARE_WINDOW.range}</Mono>
            </div>
          </div>
        </div>
        <div style={{ fontSize: 13.5, color: tokens.color.textSecondary, marginTop: tokens.spacing.sm }}>
          {alreadyHasPlants ? CARE_WINDOW.reason : "First care window"}
        </div>
        <div
          style={{
            marginTop: 8,
            background: tokens.color.surface,
            borderRadius: tokens.actionRadius,
            padding: "12px 14px",
            fontSize: 13.5,
            color: tokens.color.textSecondary,
            lineHeight: 1.45,
          }}
        >
          Based on what I know about this plant, this timing should work well.
        </div>
      </Card>

      <div style={{ fontSize: 12.5, color: tokens.color.textSecondary, textAlign: "center", lineHeight: 1.5 }}>
        {alreadyHasPlants
          ? "Notifications are on for persisted Care Windows around 09:00."
          : "Plant Nudge can send gentle nudges when a persisted Care Window is ready. The next tap asks iOS for permission."}
      </div>
    </div>
  );
}
