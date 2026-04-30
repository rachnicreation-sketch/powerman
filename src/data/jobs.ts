export interface Job {
  id: string;
  title: string;
  location: string;
  type: string;
  date: string;
  ref: string;
  description?: string;
  requirements?: string[];
  pdfUrl?: string;
}

export const initialJobs: Job[] = [
  {
    id: "36",
    title: "AGENT COMMERCIAL (B2B/B2C)",
    location: "Pointe-Noire",
    type: "CDD 12 mois puis CDI",
    date: "07/04/2026",
    ref: "36",
  },
  {
    id: "35",
    title: "ASSISTANT DES OPERATIONS",
    location: "Pointe-Noire",
    type: "Plein temps",
    date: "25/03/2026",
    ref: "35",
  },
  {
    id: "34",
    title: "CONTROLEUR FINANCIER",
    location: "Pointe-Noire",
    type: "Plein temps",
    date: "25/03/2026",
    ref: "34",
  },
  {
    id: "33",
    title: "COMPTABLE JUNIOR",
    location: "Non Defini",
    type: "Plein temps",
    date: "25/03/2026",
    ref: "33",
  },
  {
    id: "32",
    title: "INGENIEUR HSE",
    location: "Mayoko",
    type: "Plein temps",
    date: "25/03/2026",
    ref: "32",
  },
];
