// Small, self-contained plant dataset for the "All Plants" / plant detail /
// care window / add-plant screens. Kept separate from Home's own mock data
// (HERO_PLANTS / UPCOMING_PLANTS in HomeHeroStack.jsx) — Home models a busy,
// established home rhythm, while these screens tell the simpler "just
// getting started" story the reference screenshots walk through.

export const CARE_WINDOW = {
  label: "In 7–9 days",
  range: "Jul 26 – Jul 28",
  nudgeDate: "Jul 27",
  checkInTime: "09:00",
  reason: "2 plants grouped for a combined check.",
  whyGrouped:
    "These plants are checked together because their care windows fall close enough in timing to group into one calmer nudge.",
  forecastNote: "Once you've handled these, the next check may come around in about 15 days.",
  forecastRange: "Aug 3 – Aug 5",
};

export const PLANTS = [
  {
    id: "chinese-money-plant",
    name: "Chinese Money Plant",
    species: "Pilea peperomioides",
    emoji: "🍀",
    room: "Living room",
    light: "Medium light",
    humidity: "Normal home humidity",
    potSize: "Medium pot",
    status: "Not yet",
    history: [
      { date: "Jul 5", action: "Watered" },
      { date: "Jun 21", action: "Watered" },
      { date: "Jun 8", action: "Watered" },
    ],
  },
  {
    id: "monstera-deliciosa",
    name: "Monstera Deliciosa",
    species: "Monstera deliciosa",
    emoji: "🌿",
    room: "Living room",
    light: "Bright, indirect",
    humidity: "Normal home humidity",
    potSize: "Large pot",
    status: "Not yet",
    history: [{ date: "Jul 12", action: "Watered" }],
  },
];

export const PLANT_TYPE_LIBRARY = [
  { id: "pothos", name: "Pothos", emoji: "🍃" },
  { id: "snake-plant", name: "Snake Plant", emoji: "🌵" },
  { id: "monstera-deliciosa", name: "Monstera Deliciosa", emoji: "🌿" },
  { id: "peace-lily", name: "Peace Lily", emoji: "🌸" },
  { id: "zz-plant", name: "ZZ Plant", emoji: "🪴" },
  { id: "fiddle-leaf-fig", name: "Fiddle Leaf Fig", emoji: "🌳" },
  { id: "succulent-mixed", name: "Succulent (mixed)", emoji: "🌵" },
  { id: "chinese-money-plant", name: "Chinese Money Plant", species: "Pilea peperomioides", emoji: "🍀" },
];

export const ROOM_OPTIONS = ["Living room", "Bedroom", "Kitchen", "Bathroom", "Office"];
export const LIGHT_OPTIONS = [
  { value: "low", label: "Low light" },
  { value: "medium", label: "Medium light" },
  { value: "bright", label: "Bright, indirect" },
  { value: "direct", label: "Direct sun" },
];
export const HUMIDITY_OPTIONS = [
  { value: "low", label: "Dry air" },
  { value: "normal", label: "Normal home humidity" },
  { value: "high", label: "Humid" },
];
export const POT_OPTIONS = [
  { value: "small", label: "Small" },
  { value: "medium", label: "Medium" },
  { value: "large", label: "Large" },
];
