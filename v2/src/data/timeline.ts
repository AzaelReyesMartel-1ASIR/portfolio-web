export type TimelineNodeType = "education" | "experience" | "certification";

export interface TimelineItem {
  id:
    | "ia-bigdata-2026-2027"
    | "bitbox-fullstack-qa-2026"
    | "daw-2024-2026"
    | "empire-webdev-2025"
    | "cloud-canary-sysadmin-2024"
    | "asir-2022-2024"
  yearLabel: string;
  role: string;
  period: string;
  organization: string;
  details: readonly string[];
  nodeType: TimelineNodeType;
}

export const TIMELINE_ITEMS: readonly TimelineItem[] = [

  {
    id: "ia-bigdata-2026-2027",
    yearLabel: "2026–2027",
    role: "Especialización en IA y Big Data",
    period: "En curso · clases de tarde",
    organization: "CIFP Villa de Agüimes",
    details: ["IA y Big Data", "AWS Cloud Foundations", "Python"],
    nodeType: "education",
  },
  {
    id: "bitbox-fullstack-qa-2026",
    yearLabel: "2026",
    role: "Prácticas de Desarrollo Web",
    period: "Ene–Abr",
    organization: "Bitbox SL",
    details: ["Proyecto legacy", "Entornos", "GitLab y Jira", "Depuración básica"],
    nodeType: "experience",
  },
  {
    id: "daw-2024-2026",
    yearLabel: "2024–2026",
    role: "Desarrollo de Aplicaciones Web (DAW)",
    period: "Técnico Superior",
    organization: "CIFP Villa de Agüimes",
    details: [],
    nodeType: "education",
  },
  {
    id: "empire-webdev-2025",
    yearLabel: "2025",
    role: "Prácticas de SEO y webs con WordPress",
    period: "May–Jun",
    organization: "Empire Systems",
    details: ["SEO con apoyo de IA", "Plantilla WordPress"],
    nodeType: "experience",
  },
  {
    id: "cloud-canary-sysadmin-2024",
    yearLabel: "2024",
    role: "Prácticas de soporte y sistemas",
    period: "Mar–May",
    organization: "Cloud Canary Services",
    details: ["Incidencias", "Equipos y memoria", "Servidores, PC y BIOS"],
    nodeType: "experience",
  },
  {
    id: "asir-2022-2024",
    yearLabel: "2022–2024",
    role: "Administración de Sistemas en Red (ASIR)",
    period: "Técnico Superior",
    organization: "CIFP Villa de Agüimes",
    details: [],
    nodeType: "education",
  },
] as const;
