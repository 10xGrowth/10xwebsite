export const SECTION_KINDS = [
  "past",
  "present",
  "future",
  "support_requested",
  "support_offered",
  "links",
  "ama",
  "custom",
] as const;

export type SectionKind = (typeof SECTION_KINDS)[number];

export interface SectionKindConfig {
  kind: SectionKind;
  title: string;
  description: string;
  position: number;
}

export const DEFAULT_SECTIONS: SectionKindConfig[] = [
  { kind: "past", title: "The Past", description: "Where I come from and what shaped me.", position: 0 },
  { kind: "present", title: "The Present", description: "What I'm working on right now.", position: 1 },
  { kind: "future", title: "The Future", description: "Where I'm headed.", position: 2 },
  { kind: "support_requested", title: "Support I'm Looking For", description: "Ways the community can help.", position: 3 },
  { kind: "support_offered", title: "Support I Can Offer", description: "How I can help others.", position: 4 },
  { kind: "links", title: "Links", description: "Find me around the web.", position: 5 },
  { kind: "ama", title: "Ask Me Anything", description: "Open questions from the community.", position: 6 },
];

export function getSectionLabel(kind: SectionKind): string {
  return DEFAULT_SECTIONS.find((s) => s.kind === kind)?.title ?? kind;
}
