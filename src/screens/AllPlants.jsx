import { useState } from "react";
import { MoreHorizontal, ArrowUpDown } from "lucide-react";
import { tokens, ELEVATION } from "../theme";
import { ScreenFrame } from "../shared/ScreenFrame";
import { TopBar, HeaderIconButton, Avatar, PillBadge, useWobble, stopAnd } from "../shared/ui";
import { useMorphSheet, MorphOverlay } from "../shared/morph";
import { Z } from "../shared/zIndex";
import PlantDetailPage from "./PlantDetailPage";
import { PLANTS, CARE_WINDOW } from "../data/plants";

function PlantRow({ plant, groupedWith, last }) {
  const morph = useMorphSheet(ELEVATION.upcoming.idle, ELEVATION.sheet, "full");
  const { style, handlers } = useWobble(0.985);
  const isOverlay = morph.phase !== "closed";

  return (
    <>
      <div
        ref={morph.cardRef}
        {...handlers}
        onClick={stopAnd(morph.open)}
        style={{
          ...style,
          display: "flex",
          alignItems: "center",
          gap: tokens.spacing.md,
          padding: "14px 0",
          borderBottom: last ? "none" : `1px solid ${tokens.color.hairline}`,
          cursor: "pointer",
          opacity: isOverlay ? 0 : 1,
        }}
      >
        <Avatar emoji={plant.emoji} size={44} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 16, fontWeight: 700, color: tokens.color.textPrimary }}>{plant.name}</div>
          <div
            style={{
              fontSize: 11.5,
              fontWeight: 600,
              color: tokens.color.textSecondary,
              textTransform: "uppercase",
              letterSpacing: 0.4,
              marginTop: 2,
            }}
          >
            {plant.room}
          </div>
        </div>
        <PillBadge>{CARE_WINDOW.label}</PillBadge>
      </div>

      {isOverlay && (
        <MorphOverlay phase={morph.phase} rect={morph.rect} close={morph.close} onTransitionEnd={morph.onTransitionEnd} zBase={Z.NAV_DETAIL}>
          <PlantDetailPage plant={plant} groupedWith={groupedWith} onBack={morph.close} onEdit={() => {}} />
        </MorphOverlay>
      )}
    </>
  );
}

export default function AllPlants({ onBack }) {
  const [sortByName, setSortByName] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const sorted = [...PLANTS].sort((a, b) => (sortByName ? a.name.localeCompare(b.name) : 0));

  return (
    <ScreenFrame
      topBar={
        <TopBar
          leading="back"
          title="All plants"
          onLeadingClick={onBack}
          trailing={
            <div style={{ position: "relative" }}>
              <HeaderIconButton
                icon={<MoreHorizontal size={18} color={tokens.color.textPrimary} strokeWidth={2.25} />}
                onClick={() => setMenuOpen((v) => !v)}
                ariaLabel="More options"
              />
              {menuOpen && (
                <>
                  <div
                    onClick={stopAnd(() => setMenuOpen(false))}
                    style={{ position: "fixed", inset: 0, zIndex: 1 }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      top: 46,
                      right: 0,
                      background: tokens.color.surface,
                      borderRadius: tokens.actionRadius,
                      boxShadow: ELEVATION.sheet,
                      padding: 6,
                      zIndex: 2,
                      width: 190,
                    }}
                  >
                    <div
                      onClick={stopAnd(() => {
                        setSortByName(false);
                        setMenuOpen(false);
                      })}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        padding: "10px 10px",
                        borderRadius: 10,
                        fontSize: 14,
                        fontWeight: 600,
                        color: !sortByName ? tokens.color.accent : tokens.color.textPrimary,
                        cursor: "pointer",
                      }}
                    >
                      <ArrowUpDown size={14} strokeWidth={2} />
                      Sort by care window
                    </div>
                    <div
                      onClick={stopAnd(() => {
                        setSortByName(true);
                        setMenuOpen(false);
                      })}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        padding: "10px 10px",
                        borderRadius: 10,
                        fontSize: 14,
                        fontWeight: 600,
                        color: sortByName ? tokens.color.accent : tokens.color.textPrimary,
                        cursor: "pointer",
                      }}
                    >
                      <ArrowUpDown size={14} strokeWidth={2} />
                      Sort by name
                    </div>
                  </div>
                </>
              )}
            </div>
          }
        />
      }
    >
      <div style={{ fontSize: 26, fontWeight: 800, color: tokens.color.textPrimary, letterSpacing: -0.3 }}>
        All plants
      </div>
      <div style={{ fontSize: 14.5, color: tokens.color.textSecondary, marginTop: 4, marginBottom: tokens.spacing.md }}>
        {PLANTS.length} {PLANTS.length === 1 ? "plant" : "plants"} in your home rhythm.
      </div>

      {sorted.map((p, i) => (
        <PlantRow
          key={p.id}
          plant={p}
          groupedWith={PLANTS.filter((o) => o.id !== p.id).map((o) => o.id)}
          last={i === sorted.length - 1}
        />
      ))}
    </ScreenFrame>
  );
}
