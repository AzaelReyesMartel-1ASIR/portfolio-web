export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  isCaseStudy?: boolean;
  description: string;
  descriptionEn?: string;
  details?: string;
  stack: readonly string[];
  link: string | null;
}

export const PROJECTS: readonly ProjectItem[] = [
  {
    id: "aza-personal",
    number: "01",
    title: "AZA Personal — app de hábitos sin conexión",
    description:
      "Mi app personal para seguir hábitos sin internet, en PC y en camino al móvil: registro completo o mínimo en días difíciles, historial, metas, lectura y sueño, con copia de seguridad exportable. Partí de mi propio Calc y mi diseño, la uso a diario y está en uso y mejora continua.",
    descriptionEn:
      "My personal offline habit-tracking app, on PC and heading to mobile: full or minimum check-ins on hard days, history, goals, reading and sleep, with an exportable backup. I started from my own spreadsheet and design, I use it daily, and it is in use and continuous improvement.",
    stack: ["JavaScript", "Electron", "Capacitor", "Sin conexión", "Datos locales"],
    link: null,
  },
  {
    id: "negocio-local",
    number: "02",
    title: "Web de un negocio local real",
    description:
      "Web hecha desde cero con HTML, CSS y JavaScript y mantenida por mí: dominio y DNS, despliegue en OVHcloud/Netlify, Google Ads, GTM/GA4 con conversiones y SEO local. Incluido diagnosticar y corregir un bug de CSP que bloqueaba el tracking.",
    descriptionEn:
      "Website built from scratch with HTML, CSS and JavaScript and maintained by me: domain and DNS, deployment on OVHcloud/Netlify, Google Ads, GTM/GA4 with conversions and local SEO. Including diagnosing and fixing a CSP bug that was blocking tracking.",
    stack: ["HTML", "CSS", "JavaScript", "Google Ads", "GTM/GA4", "SEO local"],
    link: null,
  },
  {
    id: "plataforma-magic-daw",
    number: "03",
    title: "Plataforma de cartas Magic — proyecto final de DAW",
    description:
      "Proyecto final de DAW con apoyo de IA: carrito con control de stock ante compras simultáneas, chat privado en tiempo real con verificación de permisos, importación de datos de cartas desde una API a nuestra base de datos, Stripe y despliegue en AWS con Docker.",
    descriptionEn:
      "Final DAW project built with AI support: cart with stock control for simultaneous purchases, private real-time chat with permission checks, card data imported from an API into our database, Stripe, and deployment on AWS with Docker.",
    stack: ["Laravel", "PostgreSQL", "Docker", "AWS", "Stripe"],
    link: "https://github.com/ItsBreo/tienda-magic",
  },
  {
    id: "openbio-cloudflare",
    number: "04",
    title: "Openbio propio con Cloudflare",
    description:
      "Proyecto propio tipo openbio, hecho con ayuda de IA y encendido sin coste con Cloudflare Pages, Workers y D1. El formulario de contacto de esta web llega a mi servidor de Discord mediante una API.",
    descriptionEn:
      "My own openbio-style project, built with AI help and running at no cost on Cloudflare Pages, Workers and D1. This site's contact form reaches my Discord server through an API.",
    stack: ["Cloudflare Pages", "Workers", "D1", "JavaScript"],
    link: null,
  },
] as const;