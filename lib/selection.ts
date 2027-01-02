// What the visitor tapped on the page (instrument, location), so the enquiry
// form can start filled in. Kept in memory for this visit only.

export type Selection = { instrument?: string; area?: string; mode?: string };

export const INSTRUMENTS = ["Guitar", "Piano", "Keyboard", "Vocals"] as const;
export const ONLINE_AREA = "Online (anywhere in India)";
export const AREAS = ["Delhi Cantt", "Vasant Kunj", "South Delhi", "Gurugram", "Elsewhere in Delhi NCR", ONLINE_AREA];

let current: Selection = {};
export function setSelection(next: Selection) { current = { ...current, ...next }; }
export function getSelection(): Selection { return current; }
