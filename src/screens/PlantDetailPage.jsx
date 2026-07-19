import { Pencil, Droplet, Wind, ChevronLeft } from "lucide-react";
import { tokens, ELEVATION } from "../theme";
import { HeaderIconButton, Card, SectionLabel, ActionButton, Mono } from "../shared/ui";
import { useMorphSheet, MorphOverlay } from "../shared/morph";
import { Z } from "../shared/zIndex";
import CareWindowSheet from "./CareWindowSheet";
import { CARE_WINDOW, PLANTS } from "../data/plants";

function InfoCell({ label, value }) {
  return (
    <div style={{ flex: 1, minWidth: 0 }}>
      <div style={{ fontSize: 12, color: tokens.color.textSecondary }}>{label}</div>
      <div style={{ fontSize: 15, fontWeight: 700, color: tokens.color.textPrimary, marginTop: 3, lineHeight: 1.3 }}>
        {value}
      </div>
    </div>
  );
}

export default function PlantDetailPage({ plant, groupedWith = [], onBack, onEdit }) {
  const careWindowMorph = useMorphSheet(ELEVATION.upcoming.idle, ELEVATION.sheet, "sheet");
  const isOverlay = careWindowMorph.phase !== "closed";

  return (
    <div style={{ height: "100%", background: tokens.color.background, display: "flex", flexDirection: "column" }}>
      <div
        style={{
          position: "relative",
          flexShrink: 0,
          height: 280,
          background: `linear-gradient(160deg, ${tokens.color.accentSoft}, ${tokens.color.background})`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <span style={{ fontSize: 108 }}>{plant.emoji}</span>

        <div style={{ position: "absolute", top: 24, left: 16 }}>
          <HeaderIconButton
            icon={<ChevronLeft size={20} color={tokens.color.textPrimary} strokeWidth={2.25} />}
            onClick={onBack}
            ariaLabel="Back"
          />
        </div>
        <div style={{ position: "absolute", top: 24, right: 16 }}>
          <HeaderIconButton
            icon={<Pencil size={16} color={tokens.color.textPrimary} strokeWidth={2} />}
            onClick={onEdit}
            ariaLabel="Edit plant"
          />
        </div>
      </div>

      <div style={{ flex: 1, minHeight: 0, overflowY: "auto", padding: `${tokens.spacing.lg}px ${tokens.spacing.lg}px ${tokens.spacing.xl}px` }}>
        <div style={{ fontSize: 24, fontWeight: 800, color: tokens.color.textPrimary, letterSpacing: -0.3 }}>
          {plant.name}
        </div>
        <div style={{ fontSize: 13, fontWeight: 600, color: tokens.color.textSecondary, marginTop: 3, textTransform: "uppercase", letterSpacing: 0.4 }}>
          {plant.room}
        </div>

        <div style={{ height: 1, background: tokens.color.hairline, margin: `${tokens.spacing.lg}px 0` }} />

        <div style={{ display: "flex", gap: tokens.spacing.md }}>
          <InfoCell label="Light" value={plant.light} />
          <InfoCell label="Humidity" value={plant.humidity} />
          <InfoCell label="Pot" value={plant.potSize} />
        </div>

        <div style={{ height: tokens.spacing.lg }} />

        <Card
          tappable
          onClick={careWindowMorph.open}
          style={{ opacity: isOverlay ? 0 : 1 }}
        >
          <div ref={careWindowMorph.cardRef}>
            <div style={{ fontSize: 12, color: tokens.color.textSecondary }}>Care window</div>
            <div style={{ fontSize: 19, fontWeight: 700, color: tokens.color.textPrimary, marginTop: 2 }}>
              <Mono>{CARE_WINDOW.range}</Mono>
            </div>
            <div style={{ fontSize: 12, color: tokens.color.textSecondary, marginTop: tokens.spacing.md }}>Next window</div>
            <div style={{ fontSize: 14.5, color: tokens.color.textPrimary, marginTop: 2 }}>
              {groupedWith.length > 0
                ? `${groupedWith.length + 1} plants grouped: ${plant.name}, ${groupedWith
                    .map((id) => PLANTS.find((p) => p.id === id)?.name || id)
                    .join(", ")}.`
                : "Checked on its own for now."}
            </div>
            <div style={{ fontSize: 12, fontWeight: 700, color: tokens.color.textSecondary, marginTop: tokens.spacing.md }}>
              Why this timing
            </div>
            <div style={{ fontSize: 14, color: tokens.color.textSecondary, marginTop: 2 }}>{CARE_WINDOW.reason}</div>
          </div>
        </Card>

        <div style={{ height: tokens.spacing.xl }} />

        <SectionLabel>For this plant</SectionLabel>
        <div style={{ display: "flex", gap: tokens.spacing.sm }}>
          <ActionButton
            icon={<Droplet size={17} color={tokens.color.accent} strokeWidth={2.2} />}
            label="Watered"
            sublabel="This plant"
            active
          />
          <ActionButton
            icon={<Wind size={17} color={tokens.color.textPrimary} strokeWidth={2} />}
            label="Snooze"
            sublabel="This plant"
          />
        </div>

        <div style={{ height: tokens.spacing.xl }} />

        <SectionLabel>History</SectionLabel>
        <Card style={{ padding: 0 }}>
          {plant.history.map((h, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: tokens.spacing.sm,
                padding: "13px 18px",
                borderTop: i === 0 ? "none" : `1px solid ${tokens.color.hairline}`,
              }}
            >
              <Droplet size={14} color={tokens.color.water} strokeWidth={2.4} fill={tokens.color.water} />
              <span style={{ fontSize: 14.5, color: tokens.color.textPrimary, fontWeight: 600 }}>{h.action}</span>
              <span style={{ marginLeft: "auto", fontSize: 13, color: tokens.color.textSecondary }}>
                <Mono>{h.date}</Mono>
              </span>
            </div>
          ))}
        </Card>
      </div>

      {isOverlay && (
        <MorphOverlay
          phase={careWindowMorph.phase}
          rect={careWindowMorph.rect}
          close={careWindowMorph.close}
          onTransitionEnd={careWindowMorph.onTransitionEnd}
          zBase={Z.NAV_MODAL}
        >
          <CareWindowSheet plant={plant} groupedWith={groupedWith} onClose={careWindowMorph.close} />
        </MorphOverlay>
      )}
    </div>
  );
}
