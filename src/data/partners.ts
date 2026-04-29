export interface Partner {
  id: string;
  name: string;
  logo: string;
  sector?: string;
}

export const partners: Partner[] = [
  { id: "p1", name: "RENCO", logo: "/powerman/assets/img/portfolio/clt1.png", sector: "Pétrole & Gaz" },
  { id: "p2", name: "EXPRO", logo: "/powerman/assets/img/portfolio/clt2.png", sector: "Pétrole & Gaz" },
  { id: "p3", name: "COMINCO", logo: "/powerman/assets/img/portfolio/clt3.png", sector: "Pétrole & Gaz" },
  { id: "p4", name: "BRALICO", logo: "/powerman/assets/img/portfolio/clt4.png", sector: "Industrie" },
];
