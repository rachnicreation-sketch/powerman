import clt1 from "@/assets/partners/clt1.png";
import clt2 from "@/assets/partners/clt2.png";
import clt3 from "@/assets/partners/clt3.png";
import clt4 from "@/assets/partners/clt4.png";

export interface Partner {
  id: string;
  name: string;
  logo: string;
  sector?: string;
}

export const partners: Partner[] = [
  {
    id: "p1",
    name: "Eni",
    logo: clt1,
    sector: "Pétrole & Gaz"
  },
  {
    id: "p2",
    name: "TotalEnergies",
    logo: clt2,
    sector: "Pétrole & Gaz"
  },
  {
    id: "p3",
    name: "Perenco",
    logo: clt3,
    sector: "Pétrole & Gaz"
  },
  {
    id: "p4",
    name: "Chevron",
    logo: clt4,
    sector: "Pétrole & Gaz"
  }
];
