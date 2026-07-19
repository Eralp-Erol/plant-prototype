import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { tokens } from "../../theme";
import { TextLink, Avatar, useWobble, stopAnd } from "../../shared/ui";
import { PLANT_TYPE_LIBRARY } from "../../data/plants";

function TypeRow({ type, onSelect, last }) {
  const { style, handlers } = useWobble(0.985);
  return (
    <div
      {...handlers}
      onClick={stopAnd(() => onSelect(type))}
      style={{
        ...style,
        display: "flex",
        alignItems: "center",
        gap: tokens.spacing.md,
        padding: "14px 4px",
        borderBottom: last ? "none" : `1px solid ${tokens.color.hairline}`,
        cursor: "pointer",
      }}
    >
      <Avatar emoji={type.emoji} size={40} />
      <span style={{ fontSize: 16, color: tokens.color.textPrimary, fontWeight: 600 }}>{type.name}</span>
    </div>
  );
}

// Presented as its own full-frame sheet, on top of the Add Plant flow.
export default function PlantTypeSearch({ onSelect, onCancel }) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PLANT_TYPE_LIBRARY;
    return PLANT_TYPE_LIBRARY.filter((t) => t.name.toLowerCase().includes(q));
  }, [query]);

  return (
    <div
      style={{
        height: "100%",
        background: tokens.color.background,
        display: "flex",
        flexDirection: "column",
        boxSizing: "border-box",
        paddingTop: 24,
        paddingLeft: tokens.spacing.lg,
        paddingRight: tokens.spacing.lg,
      }}
    >
      <div
        style={{
          flexShrink: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: tokens.spacing.lg,
        }}
      >
        <TextLink onClick={onCancel} color={tokens.color.accent}>
          Cancel
        </TextLink>
        <span style={{ fontSize: 17, fontWeight: 700, color: tokens.color.textPrimary }}>Plant Type</span>
        <div style={{ width: 46 }} />
      </div>

      <div
        style={{
          flexShrink: 0,
          display: "flex",
          alignItems: "center",
          gap: 8,
          background: tokens.color.surface,
          borderRadius: tokens.actionRadius,
          padding: "12px 14px",
          marginBottom: tokens.spacing.md,
        }}
      >
        <Search size={16} color={tokens.color.textSecondary} strokeWidth={2} />
        <input
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search plant types..."
          style={{
            border: "none",
            outline: "none",
            background: "transparent",
            fontSize: 16,
            color: tokens.color.textPrimary,
            flex: 1,
            fontFamily: "inherit",
          }}
        />
      </div>

      <div style={{ flex: 1, minHeight: 0, overflowY: "auto" }}>
        {filtered.map((t, i) => (
          <TypeRow key={t.id} type={t} onSelect={onSelect} last={i === filtered.length - 1} />
        ))}
      </div>
    </div>
  );
}
