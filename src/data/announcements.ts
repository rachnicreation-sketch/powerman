export interface Announcement {
  id: string;
  title: string;
  content: string;
  date: string;
  type: "info" | "urgent" | "success";
  isActive: boolean;
  image?: string;
}

export const initialAnnouncements: Announcement[] = [
  {
    id: "1",
    title: "Nouveau Partenariat Stratégique",
    content: "Powerman Congo annonce un nouveau partenariat avec un leader mondial de l'énergie pour renforcer nos services offshore.",
    date: "15/04/2026",
    type: "info",
    isActive: true,
  },
  {
    id: "2",
    title: "Recrutement Massif - Mai 2026",
    content: "Plus de 20 nouveaux postes seront ouverts le mois prochain. Préparez vos CV !",
    date: "12/04/2026",
    type: "success",
    isActive: true,
  }
];
