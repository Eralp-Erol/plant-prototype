import { Leaf } from "lucide-react";
import { tokens } from "../../theme";
import { Card, ExpandableChoiceCard, Toggle, Mono } from "../../shared/ui";
import { ROOM_OPTIONS, LIGHT_OPTIONS, HUMIDITY_OPTIONS, POT_OPTIONS, CARE_WINDOW } from "../../data/plants";

const ROOM_CHOICES = ROOM_OPTIONS.map((r) => ({ value: r, label: r }));

export default function ContextStep({ plantLabel, context, setContext }) {
  const ready = context.light && context.humidity && context.potSize;
  const missing = [
    !context.light && "light",
    !context.humidity && "humidity",
    !context.potSize && "pot size",
  ].filter(Boolean);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: tokens.spacing.md }}>
      <div>
        <div style={{ fontSize: 26, fontWeight: 800, color: tokens.color.textPrimary, letterSpacing: -0.3 }}>
          A little context
        </div>
        <div style={{ fontSize: 15, color: tokens.color.textSecondary, marginTop: tokens.spacing.sm, lineHeight: 1.45 }}>
          This helps us estimate when {plantLabel} might need a check.
        </div>
      </div>

      <ExpandableChoiceCard
        label="Room (optional)"
        helper="Choose room"
        options={ROOM_CHOICES}
        value={context.room}
        onChange={(v) => setContext((c) => ({ ...c, room: v }))}
      />

      <ExpandableChoiceCard
        label="Light level"
        helper="Choose a room or skip it first."
        options={LIGHT_OPTIONS}
        value={context.light}
        onChange={(v) => setContext((c) => ({ ...c, light: v }))}
      />

      <ExpandableChoiceCard
        label="Humidity"
        helper="What is the air like around it?"
        options={HUMIDITY_OPTIONS}
        value={context.humidity}
        onChange={(v) => setContext((c) => ({ ...c, humidity: v }))}
      />

      <ExpandableChoiceCard
        label="Pot size"
        helper="How much soil is it sitting in?"
        options={POT_OPTIONS}
        value={context.potSize}
        onChange={(v) => setContext((c) => ({ ...c, potSize: v }))}
      />

      <Card style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: tokens.spacing.md }}>
        <div style={{ minWidth: 0 }}>
          <div style={{ fontSize: 15.5, fontWeight: 700, color: tokens.color.textPrimary }}>Include in care windows</div>
          <div style={{ fontSize: 13, color: tokens.color.textSecondary, marginTop: 3, lineHeight: 1.4 }}>
            Turn off if you'd rather look after this plant on your own for now.
          </div>
        </div>
        <Toggle on={context.includeInWindows} onChange={(v) => setContext((c) => ({ ...c, includeInWindows: v }))} />
      </Card>

      {ready ? (
        <div
          style={{
            background: tokens.color.accentSoft,
            borderRadius: tokens.radius,
            padding: tokens.cardPad,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Leaf size={15} color={tokens.color.accent} strokeWidth={2.25} />
            <div>
              <div style={{ fontSize: 12, fontWeight: 700, color: tokens.color.accent, textTransform: "uppercase", letterSpacing: 0.4 }}>
                First Care Window estimate
              </div>
              <div style={{ fontSize: 16, fontWeight: 700, color: tokens.color.textPrimary, marginTop: 1 }}>
                Care Window <Mono>{CARE_WINDOW.range}</Mono>
              </div>
            </div>
          </div>
          <div style={{ fontSize: 13.5, color: tokens.color.textSecondary, marginTop: tokens.spacing.sm, lineHeight: 1.4 }}>
            This would create a new Care Window checked around <Mono>{CARE_WINDOW.checkInTime}</Mono>.
          </div>
          <div
            style={{
              marginTop: tokens.spacing.sm,
              background: tokens.color.surface,
              borderRadius: tokens.actionRadius,
              padding: "12px 14px",
              fontSize: 13.5,
              color: tokens.color.textSecondary,
              lineHeight: 1.45,
            }}
          >
            Based on what I know about this plant, this timing should work well. Using curated species care values.
          </div>
        </div>
      ) : (
        <div style={{ fontSize: 13.5, color: tokens.color.textSecondary }}>
          Still needed: {missing.join(", ")}.
        </div>
      )}
    </div>
  );
}
