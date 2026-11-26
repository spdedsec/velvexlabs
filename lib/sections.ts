export type Section = {
  id: string;
  label: string;
};

export const HOME_SECTIONS: Section[] = [
  { id: "intro", label: "Intro" },
  { id: "discipline", label: "Discipline" },
  { id: "selected-work", label: "Work" },
  { id: "workflow", label: "Working Flow" },
  { id: "journal", label: "Journal" },
];

export const PROCESS_SECTIONS: Section[] = [
  { id: "overview", label: "Overview" },
  { id: "phase-alignment", label: "01 Alignment" },
  { id: "phase-design", label: "02 Design" },
  { id: "phase-engineering", label: "03 Build & QA" },
  { id: "phase-launch", label: "04 Launch" },
  { id: "cadence", label: "Cadence" },
];
