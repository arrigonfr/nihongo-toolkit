import { mountChips } from "./chips.js";

// Button-style mode pills over a hidden <select>.
export function pillSelect(select, descriptions = {}, groups = undefined) {
  const api = mountChips(select, {
    presentation: "button",
    wrap: false,
    descriptions,
    groups,
    groupClass: "study-pills",
  });
  return api.sync;
}
