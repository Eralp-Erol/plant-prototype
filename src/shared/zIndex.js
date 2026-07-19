// Centralized z-index tiers for nested morph overlays, so screens opened
// from within other pushed/presented screens always stack visually above
// their parent. Home's own card-level sheets use 10/30 (see
// HomeHeroStack.jsx) — everything reachable from the new navigation sits
// above that.
export const Z = {
  NAV_PUSH: 50, // Settings / All Plants / Plant Detail pushed from Home
  NAV_DETAIL: 60, // screens pushed from within another pushed screen
  NAV_MODAL: 70, // Care Window / Add Plant presented as modals
  NAV_SUBMODAL: 90, // Plant type search sheet inside Add Plant
};
