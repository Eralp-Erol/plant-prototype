import { useState } from "react";
import { Search, Camera, RotateCw, X, ShieldCheck, ChevronRight, Check } from "lucide-react";
import { tokens, ELEVATION } from "../../theme";
import { Avatar, TextLink, useWobble, stopAnd } from "../../shared/ui";
import { useMorphSheet, MorphOverlay } from "../../shared/morph";
import { Z } from "../../shared/zIndex";
import PlantTypeSearch from "./PlantTypeSearch";

const PHOTO_MATCH_CANDIDATES = [
  { id: "chinese-money-plant", name: "Chinese Money Plant", species: "Pilea peperomioides", emoji: "🍀" },
  { id: "pilea-alt", name: "Pilea Peperomioides", species: "Possible match", emoji: "🍀" },
];

function OptionCard({ icon, title, description, onClick, nodeRef }) {
  const { style, handlers } = useWobble(0.985);
  return (
    <div
      ref={nodeRef}
      {...handlers}
      onClick={stopAnd(onClick)}
      style={{
        ...style,
        display: "flex",
        alignItems: "center",
        gap: tokens.spacing.md,
        padding: "16px 18px",
        background: tokens.color.surface,
        borderRadius: tokens.radius,
        cursor: "pointer",
      }}
    >
      <div
        style={{
          width: 44,
          height: 44,
          borderRadius: 14,
          background: tokens.color.accentSoft,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        {icon}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 16, fontWeight: 700, color: tokens.color.accent }}>{title}</div>
        <div style={{ fontSize: 13, color: tokens.color.textSecondary, marginTop: 2 }}>{description}</div>
      </div>
      <ChevronRight size={18} color={tokens.color.textSecondary} strokeWidth={2} />
    </div>
  );
}

function PhotoIdentifyView({ selection, setSelection }) {
  const [candidateIndex, setCandidateIndex] = useState(0);
  const [removed, setRemoved] = useState(false);
  const candidate = PHOTO_MATCH_CANDIDATES[candidateIndex];

  return (
    <div>
      <div
        onClick={() => setSelection({ source: "photo", plantType: candidate })}
        style={{
          display: "flex",
          alignItems: "center",
          gap: tokens.spacing.md,
          padding: "14px 16px",
          background: tokens.color.accentSoft,
          borderRadius: tokens.radius,
          cursor: "pointer",
        }}
      >
        <Avatar emoji={candidate.emoji} size={48} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 16, fontWeight: 700, color: tokens.color.textPrimary }}>{candidate.name}</div>
          <div style={{ fontSize: 13, fontStyle: "italic", color: tokens.color.textSecondary }}>{candidate.species}</div>
        </div>
        <div
          style={{
            width: 26,
            height: 26,
            borderRadius: 13,
            background: tokens.color.accent,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <Check size={15} color="#fff" strokeWidth={3} />
        </div>
      </div>

      <div style={{ fontSize: 13, fontWeight: 700, color: tokens.color.textSecondary, margin: `${tokens.spacing.lg}px 0 ${tokens.spacing.sm}px` }}>
        Photo identification
      </div>

      <div
        style={{
          position: "relative",
          height: 260,
          borderRadius: tokens.radius,
          background: `linear-gradient(160deg, ${tokens.color.accentSoft}, ${tokens.color.neutralTint})`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        {removed ? (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
            <Camera size={28} color={tokens.color.textSecondary} strokeWidth={1.75} />
            <span style={{ fontSize: 13, color: tokens.color.textSecondary }}>No photo yet</span>
          </div>
        ) : (
          <span style={{ fontSize: 96 }}>{candidate.emoji}</span>
        )}

        {!removed && (
          <div style={{ position: "absolute", top: 12, right: 12, display: "flex", gap: 8 }}>
            <div
              onClick={stopAnd(() => setCandidateIndex((i) => (i + 1) % PHOTO_MATCH_CANDIDATES.length))}
              style={{
                width: 32,
                height: 32,
                borderRadius: 16,
                background: "rgba(0,0,0,0.45)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
              }}
            >
              <RotateCw size={15} color="#fff" strokeWidth={2.25} />
            </div>
            <div
              onClick={stopAnd(() => setRemoved(true))}
              style={{
                width: 32,
                height: 32,
                borderRadius: 16,
                background: "rgba(0,0,0,0.45)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
              }}
            >
              <X size={15} color="#fff" strokeWidth={2.25} />
            </div>
          </div>
        )}
      </div>

      <div style={{ display: "flex", alignItems: "flex-start", gap: 8, marginTop: tokens.spacing.md }}>
        <ShieldCheck size={14} color={tokens.color.textSecondary} strokeWidth={2} style={{ flexShrink: 0, marginTop: 1 }} />
        <span style={{ fontSize: 12.5, color: tokens.color.textSecondary, lineHeight: 1.4 }}>
          Your photo is sent to Pl@ntNet for identification, per their privacy policy.
        </span>
      </div>

      <div style={{ textAlign: "center", marginTop: tokens.spacing.lg }}>
        <TextLink
          onClick={() => {
            setRemoved(false);
            setCandidateIndex((i) => (i + 1) % PHOTO_MATCH_CANDIDATES.length);
          }}
        >
          Identify this plant
        </TextLink>
      </div>
    </div>
  );
}

// NOTE: the search-sheet MorphOverlay below is rendered exactly once, at a
// stable position in the tree, and never inside the branches below. Each
// branch used to render its own copy conditioned on `isSearchOpen` — since
// switching branches (e.g. once a plant type is picked) swaps out the whole
// subtree, React would unmount the previous MorphOverlay mid-close-transition
// and mount a fresh one already in the "closing" state, which never receives
// a transitionend event. That left `phase` stuck at "closing" forever and
// its full-screen (invisible) backdrop permanently eating clicks.
export default function MethodStep({ selection, setSelection }) {
  const searchMorph = useMorphSheet(ELEVATION.action.idle, ELEVATION.sheet, "full");
  const isSearchOpen = searchMorph.phase !== "closed";

  const selectFromSearch = (t) => {
    setSelection({ source: "search", plantType: t });
    searchMorph.close();
  };

  let body;
  if (selection.source === "photo") {
    body = <PhotoIdentifyView selection={selection} setSelection={setSelection} />;
  } else if (selection.plantType) {
    body = (
      <div>
        <div style={{ fontSize: 13, fontWeight: 700, color: tokens.color.textSecondary, marginBottom: tokens.spacing.sm }}>
          Plant type
        </div>
        <div
          ref={searchMorph.cardRef}
          onClick={searchMorph.open}
          style={{
            display: "flex",
            alignItems: "center",
            gap: tokens.spacing.md,
            padding: "14px 16px",
            background: tokens.color.surface,
            borderRadius: tokens.actionRadius,
            border: `1px solid ${tokens.color.hairline}`,
            cursor: "pointer",
            opacity: isSearchOpen ? 0 : 1,
          }}
        >
          <Avatar emoji={selection.plantType.emoji} size={40} />
          <span style={{ flex: 1, fontSize: 16, fontWeight: 600, color: tokens.color.textPrimary }}>
            {selection.plantType.name}
          </span>
          <ChevronRight size={18} color={tokens.color.textSecondary} strokeWidth={2} />
        </div>

        <div style={{ marginTop: tokens.spacing.lg, display: "flex", alignItems: "center", gap: 8 }}>
          <Camera size={15} color={tokens.color.accent} strokeWidth={2} />
          <TextLink onClick={() => setSelection({ source: "photo", plantType: null })}>
            Identify with a photo instead
          </TextLink>
        </div>
      </div>
    );
  } else {
    body = (
      <div>
        <div style={{ fontSize: 13.5, fontWeight: 700, color: tokens.color.textSecondary, marginBottom: tokens.spacing.md }}>
          Choose how to add your plant
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: tokens.spacing.md }}>
          <OptionCard
            nodeRef={searchMorph.cardRef}
            icon={<Search size={19} color={tokens.color.accent} strokeWidth={2.25} />}
            title="Search plant types"
            description="Choose from the local plant list."
            onClick={searchMorph.open}
          />
          <OptionCard
            icon={<Camera size={19} color={tokens.color.accent} strokeWidth={2.25} />}
            title="Identify with a photo"
            description="Take or choose a photo, then review matches."
            onClick={() => setSelection({ source: "photo", plantType: null })}
          />
        </div>

        <div style={{ fontSize: 14, color: tokens.color.textSecondary, marginTop: tokens.spacing.lg, lineHeight: 1.5 }}>
          Can't find your plant? That's fine — we'll use a general estimate.
          <br />
          Choose a match, search by name, or continue with a general estimate.
        </div>

        <div style={{ textAlign: "center", marginTop: tokens.spacing.lg }}>
          <TextLink onClick={() => setSelection({ source: "general", plantType: null })}>Use general estimate</TextLink>
        </div>
      </div>
    );
  }

  return (
    <>
      {body}
      {isSearchOpen && (
        <MorphOverlay
          phase={searchMorph.phase}
          rect={searchMorph.rect}
          close={searchMorph.close}
          onTransitionEnd={searchMorph.onTransitionEnd}
          zBase={Z.NAV_SUBMODAL}
        >
          <PlantTypeSearch onSelect={selectFromSearch} onCancel={searchMorph.close} />
        </MorphOverlay>
      )}
    </>
  );
}
