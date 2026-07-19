import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { tokens, FRAME_MAX_WIDTH, EASE_MORPH, ELEVATION } from "../theme";

// ---------------------------------------------------------------------------
// FLIP-style morph: card <-> sheet/full-screen, shared by every screen that
// "opens" from a tappable element (a card, a row, a header icon). This is
// the same mechanism the original Home screen used for its Care window and
// Upcoming cards — reused here so every new screen enters the same way.
// ---------------------------------------------------------------------------
const MORPH_OVERLAY_ROOT_ID = "morph-overlay-root";

function setInert(element, inert) {
  if (!element) return;
  if (inert) {
    element.setAttribute("inert", "");
    element.setAttribute("aria-hidden", "true");
  } else {
    element.removeAttribute("inert");
    element.removeAttribute("aria-hidden");
  }
}

function getMorphOverlayRoot() {
  let root = document.getElementById(MORPH_OVERLAY_ROOT_ID);
  if (!root) {
    root = document.createElement("div");
    root.id = MORPH_OVERLAY_ROOT_ID;
    document.body.prepend(root);
  }
  return root;
}

function syncMorphOverlayDom(root) {
  const overlays = Array.from(root.children);
  overlays.forEach((overlay, index) => setInert(overlay, index !== 0));
  setInert(document.getElementById("root"), overlays.length > 0);
}

export function useMorphOverlayContainer() {
  const [container, setContainer] = useState(null);

  useLayoutEffect(() => {
    const root = getMorphOverlayRoot();
    const overlay = document.createElement("div");
    overlay.setAttribute("data-morph-overlay", "");
    root.prepend(overlay);
    syncMorphOverlayDom(root);
    setContainer(overlay);

    return () => {
      overlay.remove();
      syncMorphOverlayDom(root);
      if (root.childElementCount === 0) root.remove();
    };
  }, []);

  return container;
}

// mode "sheet": inset modal (rounded, gap at top) — used for X-dismiss modals
// mode "full": edge-to-edge push (no radius) — used for drill-in navigation
export function useMorphSheet(originShadow = ELEVATION.upcoming.idle, targetShadow = ELEVATION.sheet, mode = "sheet") {
  const cardRef = useRef(null);
  const [phase, setPhase] = useState("closed"); // closed | opening | open | closing
  const [rect, setRect] = useState(null);
  const originRect = useRef(null);
  const targetRect = useRef(null);

  const open = () => {
    const r = cardRef.current.getBoundingClientRect();
    originRect.current = {
      top: r.top,
      left: r.left,
      width: r.width,
      height: r.height,
      radius: tokens.radius,
      shadow: originShadow,
    };

    const frameWidth = Math.min(window.innerWidth, FRAME_MAX_WIDTH);
    const frameLeft = (window.innerWidth - frameWidth) / 2;

    if (mode === "full") {
      targetRect.current = {
        top: 0,
        left: frameLeft,
        width: frameWidth,
        height: window.innerHeight,
        radius: 0,
        shadow: "none",
      };
    } else {
      const sheetTop = 64;
      const sheetBottom = 24;
      targetRect.current = {
        top: sheetTop,
        left: frameLeft + tokens.spacing.md,
        width: frameWidth - tokens.spacing.md * 2,
        height: window.innerHeight - sheetTop - sheetBottom,
        radius: tokens.sheetRadius,
        shadow: targetShadow,
      };
    }

    setRect(originRect.current);
    setPhase("opening");
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setRect(targetRect.current);
        setPhase("open");
      });
    });
  };

  const close = () => {
    setPhase("closing");
    setRect(originRect.current);
  };

  const onTransitionEnd = (e) => {
    if (e.propertyName !== "width" && e.propertyName !== "height") return;
    if (phase === "closing") {
      setPhase("closed");
      setRect(null);
    }
  };

  return { cardRef, phase, rect, open, close, onTransitionEnd };
}

export function stopAnd(fn) {
  return (e) => {
    e.stopPropagation();
    if (fn) fn();
  };
}

// A backdrop + sheet pair, rendered via portal straight into document.body —
// sheets are position:fixed, but a fixed element's z-index still gets
// trapped inside whatever stacking context its DOM ancestors create. A
// portal sidesteps that instead of chasing z-index numbers upward.
export function MorphOverlay({ phase, rect, close, onTransitionEnd, zBase, dimBackdrop = true, children }) {
  const container = useMorphOverlayContainer();
  const content = (
    <>
      <div
        onClick={stopAnd(close)}
        style={{
          position: "fixed",
          inset: 0,
          background: "#000",
          opacity: phase === "open" && dimBackdrop ? 0.38 : 0,
          transition: `opacity 380ms ${EASE_MORPH}`,
          zIndex: zBase,
        }}
      />
      <div
        onTransitionEnd={onTransitionEnd}
        style={{
          position: "fixed",
          top: rect.top,
          left: rect.left,
          width: rect.width,
          height: rect.height,
          borderRadius: rect.radius,
          boxShadow: rect.shadow,
          background: tokens.color.surface,
          overflow: "hidden",
          zIndex: zBase + 1,
          transition: `top 380ms ${EASE_MORPH}, left 380ms ${EASE_MORPH}, width 380ms ${EASE_MORPH}, height 380ms ${EASE_MORPH}, border-radius 380ms ${EASE_MORPH}, box-shadow 380ms ${EASE_MORPH}`,
        }}
      >
        {children}
      </div>
    </>
  );

  if (typeof document === "undefined") return content;
  if (!container) return null;
  return createPortal(content, container);
}
