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
    img: management,
    desc: "Vous recherchez de nouveaux collaborateurs ? Nous vous assistons dans votre démarche management, et vous offrons différentes possibilités et solutions.",
    tags: ["Assistantes de direction", "Commerciaux", "Ingénieurs", "Logisticiens", "Etc."],
    content: "POWERMAN & SITMAN vous accompagnent dans la recherche et la mise à disposition de cadres et de personnel d'encadrement supérieur. Grâce à une base de données de milliers de CV qualifiés, nous pouvons identifier les profils les plus pointus pour vos départements stratégiques. Qu'il s'agisse de ressources humaines, de direction commerciale ou de logistique complexe, nous disposons des outils et du réseau pour recruter vos futurs leaders."
  },
  {
    id: "engineering",
    n: "02",
    title: "ENGINEERING",
    img: engineering,
    desc: "Nous pouvons étudier ensemble vos projets et apporter notre soutien dans ce domaine par notre expérience technique. Notre connaissance métier nous permet de vous accompagner dans la gestion des projets ainsi que dans la mise à disposition d’un personnel qualifié.",
    tags: ["Études techniques", "Gestion de projet", "Personnel qualifié"],
    content: "L'ingénierie est au cœur des projets industriels, et nous fournissons une assistance technique sur-mesure. Nos ingénieurs, techniciens supérieurs et dessinateurs sont directement opérationnels pour les études, le suivi de fabrication ou la supervision de chantier. Nous mettons à disposition un personnel capable d'analyser, de chiffrer et de résoudre les défis techniques liés au pétrole, au gaz ou au BTP, tout en garantissant le respect des échéances."
  },
  {
    id: "construction",
    n: "03",
    title: "CONSTRUCTION",
    img: construction,
    desc: "Nous disposons d’un personnel qualifié dans le domaine de la construction tel que : Métallurgie et Génie civil / BTP.",
    tags: ["Mécaniciens", "Chaudronniers", "Câbleurs", "Tuyauteurs", "Soudeurs", "Coffreurs", "Ferrailleurs", "Maçons", "Plombiers", "Etc."],
    content: "Notre cœur de métier historique. Nous mobilisons des équipes complètes de techniciens et d'ouvriers ultra-qualifiés sur vos chantiers (onshore et offshore). Nos spécialistes en métallurgie (soudeurs, soudeurs TIG, tuyauteurs, chaudronniers) possèdent toutes les certifications requises (bureau Veritas, API, etc.). En génie civil, nous fournissons l'encadrement (chefs de chantier) et la main-d'œuvre nécessaire (coffreurs, ferrailleurs) pour mener à bien vos constructions industrielles."
  },
  {
    id: "administration",
    n: "04",
    title: "ADMINISTRATION",
    img: undefined,
    desc: "Un large éventail de personnel pouvant répondre a vos besoins se trouve dans notre base de données de plus de 5000 cv dans les domaines.",
    tags: ["Comptabilité", "Secrétariat", "Ressources humaines", "Etc."],
    content: "La gestion des flux d'informations et des tâches administratives est essentielle à votre compétitivité. Nos agents administratifs, secrétaires de direction, comptables et assistants RH sont soigneusement sélectionnés pour leur fiabilité, leur discrétion et leur maîtrise de l'outil informatique et linguistique. Nous détachons ces profils en intérim ou vous assistons pour leur recrutement définitif."
  },
  {
    id: "qhse",
    n: "05",
    title: "QHSE",
    img: undefined,
    desc: "Nous nous engageons à respecter les chartes qualités de nos clients. Aussi, nous nous engageons à respecter les règles de sécurité, de qualité de services auprès des clients, et enfin les règles d’hygiène, de sante pour l’ensemble de notre personnel mis à disposition.",
    tags: ["Analyse des risques", "Évaluation des risques", "Sécurité", "Qualité", "Hygiène", "Santé"],
    content: "Notre expérience terrain nous permet de vous assister dans la mise en place de l’analyse et de l’évaluation des risques. Dans les environnements industriels (notamment pétroliers et miniers), la Qualité, Hygiène, Sécurité et Environnement ne sont pas négociables. Nous vous fournissons des superviseurs HSE, des ingénieurs sécurité et des préventeurs expérimentés. Ils s'intègrent instantanément à vos procédures internes et assurent le suivi."
  },
  {
    id: "assistance",
    n: "06",
    title: "ASSISTANCE",
    img: undefined,
    desc: "Nous assurons toutes les démarches auprès des administrations portuaires, maritimes, sanitaires et sécuritaires et gardons un contact permanent.",
    tags: ["Portuaire", "Maritime", "Sanitaire", "Sécuritaire"],
    content: "Opérer en République du Congo exige une excellente connaissance des rouages administratifs, logistiques et portuaires. Notre équipe se charge de vous assister (ou de prendre entièrement en relais) dans vos démarches documentaires (visas, habilitations, dédouanements, accès aux zones portuaires de Pointe-Noire). Notre efficacité et notre réactivité permettent de débloquer des situations complexes et vous libèrent du temps pour vous concentrer sur votre centre de profit."
  },
];
