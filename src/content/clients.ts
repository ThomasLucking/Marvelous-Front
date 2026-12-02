import type { Accented, ClientLogo } from "./types";

/**
 * Clients section copy (pocs/v3/index.html, .clients).
 * Invented placeholder marks, never real brands (CLAUDE.md hard rule 6).
 */

export const clientsHeading = {
  title: { before: "They ", accent: "trust", after: " us" } satisfies Accented,
};

export const clientsRegionLabel = "Client logos (placeholders)";
export const clientsNote = "Placeholder marks · drifts left to right · pauses on hover and focus";

export const clients: ClientLogo[] = [
  { name: "Ostra", style: "plain", mark: "◐" },
  { name: "Pale Fjord", style: "serif" },
  { name: "Halden", style: "caps" },
  { name: "verso", style: "heavy", mark: "▲" },
  { name: "Kilnworks", style: "plain", mark: "◼" },
  { name: "Mondo", style: "serif" },
  { name: "Brightlane", style: "caps" },
  { name: "quill", style: "heavy", mark: "●" },
  { name: "Atlas Row", style: "plain", mark: "◇" },
  { name: "Norrland", style: "serif" },
  { name: "Fieldnote", style: "caps" },
  { name: "tern", style: "heavy", mark: "■" },
];
