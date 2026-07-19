import { useEffect, useRef, useState } from "react";
import {
  Leaf,
  Settings as SettingsIcon,
  Plus,
  ChevronRight,
  Droplet,
  Clock,
  SkipForward,
  Sparkles,
  X,
} from "lucide-react";
import { tokens, FONT, ELEVATION, FRAME_MAX_WIDTH } from "./theme";
import { Mono, useOverflowHint, useWobble, Avatar, HeaderIconButton, ActionButton, stopAnd, TextLink } from "./shared/ui";
import { useMorphSheet, MorphOverlay } from "./shared/morph";
import { Z } from "./shared/zIndex";
import SettingsScreen from "./screens/Settings";
import AllPlantsScreen from "./screens/AllPlants";
import AddPlantFlow from "./screens/addPlant/AddPlantFlow";

/**
 * Plant Nudge home screen prototype:
 *  - App shell layout: header is fixed, the hero + upcoming stack fills the
 *    rest of the viewport (no page scroll). The hero card stretches to fill
 *    whatever space is left above the Upcoming card's 80%-visible peek, and
 *    its own plant list scrolls internally, with a fade + partial-row hint
 *    whenever there's more below the fold.
 *  - Every plant row (in either card, collapsed or expanded) is its own tap
 *    target: tapping a plant opens that plant's page in a sheet, using the
 *    same FLIP morph as the two "container" sheets (Care window / Upcoming),
 *    just layered above them. The same morph also powers the header's
 *    Settings/Add entry points and the Upcoming sheet's "All plants" link,
 *    just targeting a full-screen destination instead of an inset sheet.
 *  - Only calendar dates and discrete time durations render in monospace
 *    (via <Mono>) — relative phrases like "In 2 days" or "Watered 9 days
 *    ago" stay in the regular typeface, since they're prose, not a date.
 *
 * Plain React + inline styles, lucide-react for icons — no react-native /
 * reanimated imports, this needs to render as a browser artifact.
 */

const DEFAULT_SNOOZE = "3h";
const DEFAULT_SKIP = "1d";

const HERO_PLANTS = [
  { id: "1", name: "Monstera", type: "Tropical foliage", status: "Soil is dry", detail: "Watered 9 days ago", emoji: "🌿", urgent: true },
  { id: "2", name: "Snake Plant", type: "Low-water succulent", status: "Topsoil dry to touch", detail: "Watered 14 days ago", emoji: "🪴", urgent: false },
  { id: "7", name: "Peace Lily", type: "Tropical flowering", status: "Leaves drooping", detail: "Watered 6 days ago", emoji: "🌸", urgent: true },
  { id: "8", name: "Basil", type: "Herb", status: "Soil dry, leaves wilting", detail: "Watered 4 days ago", emoji: "🌱", urgent: false },
  { id: "11", name: "Rubber Plant", type: "Tropical foliage", status: "Soil dry 2in down", detail: "Watered 8 days ago", emoji: "🌿", urgent: false },
  { id: "12", name: "Calathea", type: "Prayer plant", status: "Leaves curling", detail: "Watered 5 days ago", emoji: "🍃", urgent: true },
  { id: "13", name: "Bird of Paradise", type: "Tropical foliage", status: "Topsoil dry", detail: "Watered 10 days ago", emoji: "🌴", urgent: false },
  { id: "14", name: "Orchid", type: "Epiphyte", status: "Roots pale, needs soak", detail: "Watered 12 days ago", emoji: "🌺", urgent: true },
];

const UPCOMING_PLANTS = [
  { id: "3", name: "Pothos", type: "Trailing vine", daysLabel: "In 2 days", detail: "Watered 5 days ago", emoji: "🍃" },
  { id: "4", name: "Fern", type: "Boston fern", daysLabel: "In 4 days", detail: "Watered 3 days ago", emoji: "🌿" },
  { id: "5", name: "Aloe Vera", type: "Succulent", daysLabel: "In 6 days", detail: "Watered 8 days ago", emoji: "🌵" },
  { id: "6", name: "ZZ Plant", type: "Low-light plant", daysLabel: "In 9 days", detail: "Watered 12 days ago", emoji: "🪴" },
  { id: "9", name: "Jade Plant", type: "Succulent", daysLabel: "In 11 days", detail: "Watered 10 days ago", emoji: "🌵" },
  { id: "10", name: "Spider Plant", type: "Hanging plant", daysLabel: "In 13 days", detail: "Watered 9 days ago", emoji: "🍃" },
];

const NEXT_WINDOW_ESTIMATE = {
  range: "Aug 13 – Aug 17",
  note: "~2 plants may line up",
};

// ---------------------------------------------------------------------------
// Header — logo + name (left), Settings/Add icon buttons (right)
// ---------------------------------------------------------------------------
function Header({ autoOpenAddPlant, onAutoOpenConsumed }) {
  const settingsMorph = useMorphSheet(ELEVATION.header.idle, ELEVATION.sheet, "full");
  const addPlantMorph = useMorphSheet(ELEVATION.header.idle, ELEVATION.sheet, "sheet");
  const isSettingsOverlay = settingsMorph.phase !== "closed";
  const isAddPlantOverlay = addPlantMorph.phase !== "closed";
  // Captured at the moment Add Plant opens, so the confirmation step's CTA
  // ("Allow notifications" vs "Done") stays correct for that presentation
  // even once the triggering autoOpenAddPlant prop resets on the next render.
  const [addPlantIsFirstEver, setAddPlantIsFirstEver] = useState(false);

  useEffect(() => {
    if (autoOpenAddPlant) {
      setAddPlantIsFirstEver(true);
      addPlantMorph.open();
      onAutoOpenConsumed?.();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoOpenAddPlant]);

  return (
    <div
      style={{
        flexShrink: 0,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: tokens.spacing.lg,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: tokens.spacing.sm }}>
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: 18,
            background: tokens.color.accentSoft,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Leaf size={18} color={tokens.color.accent} strokeWidth={2.25} />
        </div>
        <span style={{ fontSize: 18, fontWeight: 700, color: tokens.color.textPrimary }}>
          Plant Nudge
        </span>
      </div>
      <div style={{ display: "flex", gap: tokens.spacing.sm }}>
        <div ref={settingsMorph.cardRef} style={{ opacity: isSettingsOverlay ? 0 : 1 }}>
          <HeaderIconButton
            icon={<SettingsIcon size={18} color={tokens.color.textPrimary} strokeWidth={2} />}
            onClick={settingsMorph.open}
            ariaLabel="Settings"
          />
        </div>
        <div ref={addPlantMorph.cardRef} style={{ opacity: isAddPlantOverlay ? 0 : 1 }}>
          <HeaderIconButton
            icon={<Plus size={18} color={tokens.color.textPrimary} strokeWidth={2} />}
            onClick={() => {
              setAddPlantIsFirstEver(false);
              addPlantMorph.open();
            }}
            ariaLabel="Add plant"
          />
        </div>
      </div>

      {isSettingsOverlay && (
        <MorphOverlay
          phase={settingsMorph.phase}
          rect={settingsMorph.rect}
          close={settingsMorph.close}
          onTransitionEnd={settingsMorph.onTransitionEnd}
          zBase={Z.NAV_PUSH}
        >
          <SettingsScreen onBack={settingsMorph.close} />
        </MorphOverlay>
      )}
      {isAddPlantOverlay && (
        <MorphOverlay
          phase={addPlantMorph.phase}
          rect={addPlantMorph.rect}
          close={addPlantMorph.close}
          onTransitionEnd={addPlantMorph.onTransitionEnd}
          zBase={Z.NAV_PUSH}
        >
          <AddPlantFlow onClose={addPlantMorph.close} alreadyHasPlants={!addPlantIsFirstEver} />
        </MorphOverlay>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Calm, equal-weight action row — Mark Watered / Snooze / Skip
// ---------------------------------------------------------------------------
function ActionRow() {
  return (
    <div style={{ display: "flex", gap: tokens.spacing.sm, marginTop: tokens.spacing.sm }}>
      <ActionButton
        icon={<Droplet size={16} color={tokens.color.textPrimary} strokeWidth={2} />}
        label="Mark Watered"
      />
      <ActionButton
        icon={<Clock size={16} color={tokens.color.textPrimary} strokeWidth={2} />}
        label={<>Snooze - <Mono>{DEFAULT_SNOOZE}</Mono></>}
      />
      <ActionButton
        icon={<SkipForward size={16} color={tokens.color.textPrimary} strokeWidth={2} />}
        label={<>Skip - <Mono>{DEFAULT_SKIP}</Mono></>}
      />
    </div>
  );
}

// ---------------------------------------------------------------------------
// Plant detail sheet content — what a tapped plant row morphs into
// ---------------------------------------------------------------------------
function PlantDetailContent({ plant, onClose }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <div style={{ display: "flex", justifyContent: "center", paddingTop: tokens.spacing.sm }}>
        <div style={{ width: 36, height: 4, borderRadius: 2, background: tokens.color.hairline }} />
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          padding: `${tokens.spacing.sm}px ${tokens.spacing.lg}px 0`,
        }}
      >
        <div
          onClick={onClose}
          style={{
            width: 28,
            height: 28,
            borderRadius: 14,
            background: tokens.color.background,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
          }}
        >
          <X size={14} color={tokens.color.textSecondary} strokeWidth={2.25} />
        </div>
      </div>

      <div
        style={{
          flex: 1,
          overflowY: "auto",
          padding: `${tokens.spacing.sm}px ${tokens.spacing.lg}px ${tokens.spacing.lg}px`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: tokens.spacing.md }}>
          <Avatar emoji={plant.emoji} size={56} />
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: 20, fontWeight: 700, color: tokens.color.textPrimary }}>
              {plant.name}
            </div>
            <div style={{ fontSize: 13, color: tokens.color.textSecondary }}>{plant.type}</div>
          </div>
        </div>

        <div style={{ marginTop: tokens.spacing.md }}>
          {plant.status && (
            <div style={{ display: "flex", alignItems: "center", fontSize: 14, color: tokens.color.textSecondary, gap: 6 }}>
              <Droplet
                size={13}
                color={tokens.color.water}
                strokeWidth={2.4}
                fill={tokens.color.water}
                style={{ flexShrink: 0 }}
              />
              {plant.status}
            </div>
          )}
          {plant.daysLabel && (
            <span
              style={{
                display: "inline-block",
                fontSize: 12,
                fontWeight: 600,
                color: tokens.color.warning,
                background: tokens.color.warningSoft,
                padding: "4px 9px",
                borderRadius: 20,
                marginTop: 6,
              }}
            >
              {plant.daysLabel}
            </span>
          )}
          {plant.detail && (
            <div style={{ fontSize: 12.5, color: tokens.color.textSecondary, marginTop: 6 }}>
              {plant.detail}
            </div>
          )}
        </div>

        <div style={{ height: 1, background: tokens.color.hairline, margin: `${tokens.spacing.md}px 0` }} />

        <ActionRow />
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Shared plant row (hero list) — tap opens this plant's own sheet
// ---------------------------------------------------------------------------
function PlantRow({ plant, last }) {
  const { cardRef, phase, rect, open, close, onTransitionEnd } = useMorphSheet();
  const isOverlay = phase !== "closed";

  return (
    <>
      <div
        ref={cardRef}
        onClick={stopAnd(open)}
        style={{
          display: "flex",
          alignItems: "center",
          paddingTop: tokens.spacing.md,
          paddingBottom: tokens.spacing.md,
          borderBottomWidth: last ? 0 : 1,
          borderBottomStyle: "solid",
          borderBottomColor: tokens.color.hairline,
          cursor: "pointer",
          opacity: isOverlay ? 0 : 1,
        }}
      >
        <Avatar emoji={plant.emoji} size={40} />
        <div style={{ flex: 1, minWidth: 0, marginLeft: tokens.spacing.sm }}>
          <div style={{ fontSize: 15, fontWeight: 600, color: tokens.color.textPrimary }}>
            {plant.name}
          </div>
          <div style={{ fontSize: 12.5, color: tokens.color.textSecondary }}>{plant.type}</div>
        </div>
      </div>

      {isOverlay && (
        <MorphOverlay phase={phase} rect={rect} close={close} onTransitionEnd={onTransitionEnd} zBase={30}>
          <PlantDetailContent plant={plant} onClose={close} />
        </MorphOverlay>
      )}
    </>
  );
}

// ---------------------------------------------------------------------------
// Hero card — date range + scrollable list — morphs into a sheet
// ---------------------------------------------------------------------------
function DateRangeHeading() {
  return (
    <span style={{ fontSize: 13, fontWeight: 600, color: tokens.color.textSecondary }}>
      Tue <Mono>16 Jul</Mono> - Fri <Mono>19 Jul</Mono>
    </span>
  );
}

// The countdown is the thing that actually demands attention, so it carries
// the size/weight/color the date range used to have — droplet ties it
// explicitly to "water is needed," not just "here's when."
function WindowStatusHeading({ showChevron }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
        <Droplet size={22} color={tokens.color.water} strokeWidth={2.3} fill={tokens.color.water} />
        <span style={{ fontSize: 25, fontWeight: 700, color: tokens.color.textPrimary, letterSpacing: -0.3 }}>
          In 2 days
        </span>
      </div>
      {showChevron && <ChevronRight size={20} color={tokens.color.textSecondary} strokeWidth={2} />}
    </div>
  );
}

function HeroCollapsedContent() {
  const listRef = useRef(null);
  const overflowing = useOverflowHint(listRef);

  return (
    <>
      <div style={{ flexShrink: 0 }}>
        <DateRangeHeading />

        <div style={{ marginTop: 4 }}>
          <WindowStatusHeading showChevron />
        </div>

        <div style={{ fontSize: 13.5, color: tokens.color.textSecondary, marginTop: 4 }}>
          {HERO_PLANTS.length} plants are ready for their next drink.
        </div>

        <div
          style={{
            height: 1,
            background: tokens.color.hairline,
            margin: `${tokens.spacing.md}px 0 0`,
          }}
        />
      </div>

      <div ref={listRef} style={{ flex: 1, minHeight: 0, overflowY: "auto", position: "relative" }}>
        {HERO_PLANTS.map((p, i) => (
          <PlantRow key={p.id} plant={p} last={i === HERO_PLANTS.length - 1} />
        ))}
        {overflowing && (
          <div
            style={{
              position: "sticky",
              bottom: 0,
              left: 0,
              right: 0,
              height: 28,
              marginTop: -28,
              background: `linear-gradient(to bottom, rgba(255,255,255,0), ${tokens.color.surface})`,
              pointerEvents: "none",
            }}
          />
        )}
      </div>

      <div style={{ flexShrink: 0 }}>
        <ActionRow />
      </div>
    </>
  );
}

function HeroExpandedContent() {
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <div style={{ display: "flex", justifyContent: "center", paddingTop: tokens.spacing.sm }}>
        <div style={{ width: 36, height: 4, borderRadius: 2, background: tokens.color.hairline }} />
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: `${tokens.spacing.md}px ${tokens.spacing.lg}px`,
        }}
      >
        <span style={{ fontSize: 20, fontWeight: 700, color: tokens.color.textPrimary }}>
          Care window
        </span>
      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: `0 ${tokens.spacing.lg}px ${tokens.spacing.lg}px` }}>
        <DateRangeHeading />
        <div style={{ marginTop: 6 }}>
          <WindowStatusHeading />
        </div>
        <div style={{ fontSize: 13.5, color: tokens.color.textSecondary, marginTop: 4 }}>
          We'll nudge you again if either plant is still dry after this window closes.
        </div>

        <div style={{ height: 1, background: tokens.color.hairline, margin: `${tokens.spacing.md}px 0 0` }} />

        <div>
          {HERO_PLANTS.map((p, i) => (
            <PlantRow key={p.id} plant={p} last={i === HERO_PLANTS.length - 1} />
          ))}
        </div>

        <ActionRow />
      </div>
    </div>
  );
}

function HeroCard() {
  const { cardRef, phase, rect, open, close, onTransitionEnd } = useMorphSheet(
    ELEVATION.hero.idle,
    ELEVATION.sheet
  );
  const { style, handlers } = useWobble(0.99, ELEVATION.hero);
  const isOverlay = phase !== "closed";

  return (
    <>
      <div ref={cardRef} style={{ height: "100%", position: "relative", opacity: isOverlay ? 0 : 1 }}>
        <div
          {...handlers}
          onClick={open}
          style={{
            ...style,
            height: "100%",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            background: tokens.color.surface,
            borderRadius: tokens.radius,
            paddingTop: tokens.cardPad,
            paddingLeft: tokens.cardPad,
            paddingRight: tokens.cardPad,
            paddingBottom: tokens.cardPad - 8,
            cursor: "pointer",
            userSelect: "none",
          }}
        >
          <HeroCollapsedContent />
        </div>
      </div>

      {isOverlay && (
        <MorphOverlay phase={phase} rect={rect} close={close} onTransitionEnd={onTransitionEnd} zBase={10}>
          <HeroExpandedContent />
        </MorphOverlay>
      )}
    </>
  );
}

// ---------------------------------------------------------------------------
// Stacked card — "Upcoming" — morphs into a sheet; its rows open their own
// ---------------------------------------------------------------------------
const CARD_HEIGHT = 226;
const CARD_HIDDEN = Math.round(CARD_HEIGHT * 0.2); // tucked behind hero, left blank
const CARD_VISIBLE = CARD_HEIGHT - CARD_HIDDEN; // 80%, holds all real content

function EstimationNote({ compact }) {
  return (
    <div
      style={{
        marginTop: compact ? tokens.spacing.sm : tokens.spacing.md,
        display: "flex",
        alignItems: compact ? "center" : "flex-start",
        gap: 6,
        padding: compact ? "6px 10px" : tokens.spacing.md,
        borderRadius: compact ? 10 : tokens.radius,
        border: `1px dashed ${tokens.color.hairline}`,
      }}
    >
      <Sparkles
        size={compact ? 12 : 14}
        color={tokens.color.textSecondary}
        strokeWidth={2}
        style={{ flexShrink: 0, marginTop: compact ? 0 : 2 }}
      />
      {compact ? (
        <span style={{ fontSize: 11.5, color: tokens.color.textSecondary, minWidth: 0 }}>
          Next window (est.) · <Mono>{NEXT_WINDOW_ESTIMATE.range}</Mono>
        </span>
      ) : (
        <div style={{ minWidth: 0 }}>
          <div
            style={{
              fontSize: 11,
              fontWeight: 700,
              color: tokens.color.textSecondary,
              textTransform: "uppercase",
              letterSpacing: 0.5,
            }}
          >
            Next window · estimated
          </div>
          <div style={{ fontSize: 15, fontWeight: 700, color: tokens.color.textPrimary, marginTop: 2 }}>
            <Mono>{NEXT_WINDOW_ESTIMATE.range}</Mono>
          </div>
          <div style={{ fontSize: 12.5, color: tokens.color.textSecondary, marginTop: 2 }}>
            {NEXT_WINDOW_ESTIMATE.note} — this will firm up as you log more waterings.
          </div>
        </div>
      )}
    </div>
  );
}

function UpcomingRow({ plant, compact }) {
  const { cardRef, phase, rect, open, close, onTransitionEnd } = useMorphSheet();
  const isOverlay = phase !== "closed";

  return (
    <>
      <div
        ref={cardRef}
        onClick={stopAnd(open)}
        style={{
          display: "flex",
          alignItems: "center",
          paddingTop: tokens.spacing.sm,
          paddingBottom: tokens.spacing.sm,
          cursor: "pointer",
          opacity: isOverlay ? 0 : 1,
        }}
      >
        <Avatar emoji={plant.emoji} size={compact ? 28 : 34} />
        <div style={{ flex: 1, minWidth: 0, marginLeft: tokens.spacing.sm }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: tokens.color.textPrimary }}>
            {plant.name}
          </div>
          {!compact && (
            <div style={{ fontSize: 12, color: tokens.color.textSecondary }}>
              {plant.type} · {plant.detail}
            </div>
          )}
        </div>
        <span style={{ fontSize: 12, fontWeight: 600, color: tokens.color.textSecondary }}>
          {plant.daysLabel}
        </span>
      </div>

      {isOverlay && (
        <MorphOverlay phase={phase} rect={rect} close={close} onTransitionEnd={onTransitionEnd} zBase={30}>
          <PlantDetailContent plant={plant} onClose={close} />
        </MorphOverlay>
      )}
    </>
  );
}

function UpcomingContent({ expanded, onClose }) {
  const preview = UPCOMING_PLANTS.slice(0, 2);
  const remaining = UPCOMING_PLANTS.length - preview.length;
  const allPlantsMorph = useMorphSheet(ELEVATION.upcoming.idle, ELEVATION.sheet, "full");
  const isAllPlantsOverlay = allPlantsMorph.phase !== "closed";

  if (!expanded) {
    return (
      <div
        style={{
          paddingTop: CARD_HIDDEN + tokens.spacing.sm,
          paddingLeft: tokens.cardPad,
          paddingRight: tokens.cardPad,
          paddingBottom: tokens.spacing.md,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 16, fontWeight: 700, color: tokens.color.textPrimary }}>
            Upcoming
          </span>
          <span style={{ fontSize: 12, fontWeight: 600, color: tokens.color.textSecondary }}>
            {UPCOMING_PLANTS.length}
          </span>
        </div>
        <div style={{ marginTop: 2 }}>
          {preview.map((p) => (
            <UpcomingRow key={p.id} plant={p} compact />
          ))}
        </div>
        {remaining > 0 && (
          <div style={{ fontSize: 12, color: tokens.color.textSecondary, marginTop: 2 }}>
            +{remaining} more · tap to see all
          </div>
        )}
        <EstimationNote compact />
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <div style={{ display: "flex", justifyContent: "center", paddingTop: tokens.spacing.sm }}>
        <div style={{ width: 36, height: 4, borderRadius: 2, background: tokens.color.hairline }} />
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: `${tokens.spacing.md}px ${tokens.spacing.lg}px`,
        }}
      >
        <span style={{ fontSize: 20, fontWeight: 700, color: tokens.color.textPrimary }}>
          Upcoming
        </span>
        <div
          onClick={onClose}
          style={{
            width: 28,
            height: 28,
            borderRadius: 14,
            background: tokens.color.background,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
          }}
        >
          <X size={14} color={tokens.color.textSecondary} strokeWidth={2.25} />
        </div>
      </div>
      <div
        style={{
          flex: 1,
          overflowY: "auto",
          padding: `0 ${tokens.spacing.lg}px ${tokens.spacing.lg}px`,
        }}
      >
        {UPCOMING_PLANTS.map((p, i) => (
          <div
            key={p.id}
            style={{
              borderTop: i === 0 ? "none" : `1px solid ${tokens.color.hairline}`,
            }}
          >
            <UpcomingRow plant={p} compact={false} />
          </div>
        ))}
        <EstimationNote />

        <div
          ref={allPlantsMorph.cardRef}
          style={{
            marginTop: tokens.spacing.md,
            textAlign: "center",
            padding: "12px 0",
            opacity: isAllPlantsOverlay ? 0 : 1,
          }}
        >
          <TextLink onClick={allPlantsMorph.open}>See all plants</TextLink>
        </div>
      </div>

      {isAllPlantsOverlay && (
        <MorphOverlay
          phase={allPlantsMorph.phase}
          rect={allPlantsMorph.rect}
          close={allPlantsMorph.close}
          onTransitionEnd={allPlantsMorph.onTransitionEnd}
          zBase={Z.NAV_PUSH}
        >
          <AllPlantsScreen onBack={allPlantsMorph.close} />
        </MorphOverlay>
      )}
    </div>
  );
}

function UpcomingStack() {
  const { cardRef, phase, rect, open, close, onTransitionEnd } = useMorphSheet();
  const { style: wobbleStyle, handlers } = useWobble(0.98, ELEVATION.upcoming);
  const isOverlay = phase !== "closed";
  const expanded = phase === "open" || phase === "opening";

  return (
    <>
      <div ref={cardRef} style={{ height: "100%", position: "relative", opacity: isOverlay ? 0 : 1 }}>
        <div
          {...handlers}
          onClick={open}
          style={{
            ...wobbleStyle,
            height: "100%",
            boxSizing: "border-box",
            background: tokens.color.surface,
            borderRadius: tokens.radius,
            cursor: "pointer",
            userSelect: "none",
          }}
        >
          <UpcomingContent expanded={false} />
        </div>
      </div>

      {isOverlay && (
        <MorphOverlay phase={phase} rect={rect} close={close} onTransitionEnd={onTransitionEnd} zBase={10}>
          <UpcomingContent expanded={expanded} onClose={close} />
        </MorphOverlay>
      )}
    </>
  );
}

// ---------------------------------------------------------------------------
// Screen — app shell: fixed header, hero stretches to fill remaining space,
// upcoming pinned at the bottom, 80% visible.
// ---------------------------------------------------------------------------
export default function HomeHeroStack({ autoOpenAddPlant, onAutoOpenConsumed }) {
  return (
    <div
      style={{
        background: tokens.color.background,
        height: "100vh",
        overflow: "hidden",
        display: "flex",
        justifyContent: "center",
        fontFamily: FONT,
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: FRAME_MAX_WIDTH,
          height: "100%",
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
          paddingTop: 24,
          paddingLeft: tokens.spacing.lg,
          paddingRight: tokens.spacing.lg,
        }}
      >
        <Header autoOpenAddPlant={autoOpenAddPlant} onAutoOpenConsumed={onAutoOpenConsumed} />

        <div style={{ position: "relative", flex: 1, minHeight: 0 }}>
          <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: CARD_VISIBLE, zIndex: 3 }}>
            <HeroCard />
          </div>
          <div
            style={{
              position: "absolute",
              left: tokens.spacing.sm,
              right: tokens.spacing.sm,
              bottom: 0,
              height: CARD_HEIGHT,
              zIndex: 2,
            }}
          >
            <UpcomingStack />
          </div>
        </div>

        <div style={{ height: tokens.spacing.md, flexShrink: 0 }} />
      </div>
    </div>
  );
}
