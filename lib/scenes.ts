export interface SceneOverlayConfig {
  at: number;
  text: string;
  side?: "center" | "left" | "right";
}

export interface SceneSequence {
  type: "sequence";
  id: string;
  manifest: string;
  overlays?: SceneOverlayConfig[];
}

export interface SceneContent {
  type: "content";
  id: "menu" | "chef" | "reservation";
}

export type Scene = SceneSequence | SceneContent;

export const scenes: Scene[] = [
  {
    type: "sequence",
    id: "exterior",
    manifest: "/sequences/restaurant/exterior/manifest.json",
    overlays: [
      { at: 0.0, text: "Zenith", side: "center" },
      { at: 0.6, text: "Friedrichstraße, Berlin", side: "left" },
    ],
  },
  {
    type: "sequence",
    id: "bar",
    manifest: "/sequences/restaurant/bar/manifest.json",
    overlays: [{ at: 0.3, text: "Der Empfang", side: "right" }],
  },
  {
    type: "sequence",
    id: "dining",
    manifest: "/sequences/restaurant/dining/manifest.json",
    overlays: [
      { at: 0.2, text: "64 Plätze, eine Geschichte", side: "left" },
      { at: 0.7, text: "Sternküche trifft Gastfreundschaft", side: "right" },
    ],
  },
  {
    type: "sequence",
    id: "kitchen",
    manifest: "/sequences/restaurant/kitchen/manifest.json",
    overlays: [{ at: 0.35, text: "Offene Küche, ehrliche Zutaten", side: "center" }],
  },
  {
    type: "sequence",
    id: "private",
    manifest: "/sequences/restaurant/private/manifest.json",
    overlays: [{ at: 0.4, text: "Ihr privates Dinner-Erlebnis", side: "right" }],
  },
  { type: "content", id: "menu" },
  { type: "content", id: "chef" },
  { type: "content", id: "reservation" },
];
