import construction from "@/assets/service-construction.jpg";
import engineering from "@/assets/service-engineering.jpg";
import management from "@/assets/service-management.jpg";

export interface Service {
  id: string;
  n: string;
  title: string;
  img?: string;
  desc: string;
  tags: string[];
  content: string;
}

export const initialServices: Service[] = [
  {
    id: "management",
    n: "01",
    title: "MANAGEMENT",
    img: "/powerman/assets/img/project-11.jpg",
    desc: "Assistance pour le recrutement de cadres (Assistants, Commerciaux, Ingénieurs, Logisticiens).",
    tags: ["Assistantes de direction", "Commerciaux", "Ingénieurs", "Logisticiens"],
    content: "POWERMAN & SITMAN vous accompagnent dans la recherche et la mise à disposition de cadres et de personnel d'encadrement supérieur. Grâce à une base de données de milliers de CV qualifiés, nous pouvons identifier les profils les plus pointus pour vos départements stratégiques."
  },
  {
    id: "engineering",
    n: "02",
    title: "ENGINEERING",
    img: "/powerman/assets/img/project-22.jpg",
    desc: "Étude de projets et mise à disposition de personnel qualifié.",
    tags: ["Études techniques", "Gestion de projet", "Personnel qualifié"],
    content: "Nous pouvons étudier ensemble vos projets et apporter notre soutien dans ce domaine par notre expérience technique. Notre connaissance métier nous permet de vous accompagner dans la gestion des projets ainsi que dans la mise à disposition d’un personnel qualifié."
  },
  {
    id: "construction",
    n: "03",
    title: "CONSTRUCTION",
    img: "/powerman/assets/img/project-44.jpg",
    desc: "Accompagnement en métallurgie (soudeurs, tuyauteurs) et génie civil/BTP (maçons, coffreurs).",
    tags: ["Soudeurs", "Tuyauteurs", "Maçons", "Coffreurs"],
    content: "Nous disposons d’un personnel qualifié dans le domaine de la construction tel que : Métallurgie (soudeurs, soudeurs TIG, tuyauteurs, chaudronniers) et Génie civil / BTP (maçons, coffreurs, ferrailleurs)."
  },
  {
    id: "administration",
    n: "04",
    title: "ADMINISTRATION",
    img: "/powerman/assets/img/project-33.jpg",
    desc: "Personnel en comptabilité, secrétariat et ressources humaines.",
    tags: ["Comptabilité", "Secrétariat", "Ressources humaines"],
    content: "Un large éventail de personnel pouvant répondre à vos besoins se trouve dans notre base de données de plus de 5000 CV dans les domaines de la comptabilité, du secrétariat et des ressources humaines."
  },
  {
    id: "qhse",
    n: "05",
    title: "QHSE",
    img: "/powerman/assets/img/project-5.jpg",
    desc: "Respect des chartes qualité/sécurité, analyse et évaluation des risques terrain.",
    tags: ["Analyse des risques", "Sécurité", "Qualité", "Hygiène", "Santé"],
    content: "Nous nous engageons à respecter les chartes qualité de nos clients. Aussi, nous nous engageons à respecter les règles de sécurité, de qualité de services auprès des clients, et enfin les règles d’hygiène et de santé pour l’ensemble de notre personnel mis à disposition."
  },
  {
    id: "assistance",
    n: "06",
    title: "ASSISTANCE",
    img: "/powerman/assets/img/project-6.jpg",
    desc: "Formations adaptées, assistance technique et recrutement sur mesure.",
    tags: ["Formations", "Assistance technique", "Recrutement"],
    content: "Nous assurons toutes les démarches auprès des administrations portuaires, maritimes, sanitaires et sécuritaires. Nous proposons également des formations adaptées aux besoins de nos clients."
  }
];
