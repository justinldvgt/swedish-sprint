/** One step of the B1 → B2 path: a word theme, a grammar topic and a text that belong together. */
export type PathUnit = {
  id: string;
  title: string;
  sv: string;
  summary: string;
  /** Theme name in `words-b2.ts`. */
  theme: string;
  grammarId: string;
  readingId: string;
};

export const b2Path: PathUnit[] = [
  { id: "work", title: "Working life", sv: "Arbetsliv", summary: "Talk about careers, contracts and how work is changing.", theme: "Working life", grammarId: "partikelverb", readingId: "distansarbete" },
  { id: "media", title: "Media and information", sv: "Medier", summary: "Follow the news and weigh up what you read.", theme: "Media and information", grammarId: "utbrytning", readingId: "kallkritik" },
  { id: "consumption", title: "Consumption and sustainability", sv: "Konsumtion", summary: "Discuss what we buy, use and throw away.", theme: "Consumption and sustainability", grammarId: "particip", readingId: "secondhand" },
  { id: "education", title: "Education and learning", sv: "Utbildning", summary: "Describe studies, courses and second chances.", theme: "Education and learning", grammarId: "relativ", readingId: "folkhogskola" },
  { id: "wellbeing", title: "Mind and wellbeing", sv: "Välmående", summary: "Talk about stress, rest and what you would do differently.", theme: "Mind and wellbeing", grammarId: "konditionalis", readingId: "utmattning" },
  { id: "debate", title: "Debate and opinion", sv: "Debatt", summary: "Build an argument and weigh two sides against each other.", theme: "Debate and opinion", grammarId: "sambandsord", readingId: "kollektivtrafik" },
];

export const pathUnitById: Map<string, PathUnit> = new Map(b2Path.map((u) => [u.id, u]));
