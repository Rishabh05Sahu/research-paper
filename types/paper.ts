export type ResearchDomain =
  | "Computer Science"
  | "Biology"
  | "Physics"
  | "Chemistry"
  | "Mathematics"
  | "Social Sciences";

export type ReadingStage =
  | "Abstract Read"
  | "Introduction Done"
  | "Methodology Done"
  | "Results Analyzed"
  | "Fully Read"
  | "Notes Completed";

export type ImpactScore =
  | "High Impact"
  | "Medium Impact"
  | "Low Impact"
  | "Unknown";

export interface Paper {
  _id?: string;
  title: string;
  firstAuthor: string;
  researchDomain: ResearchDomain;
  readingStage: ReadingStage;
  citationCount: number;
  impactScore: ImpactScore;
  dateAdded: string;
}
