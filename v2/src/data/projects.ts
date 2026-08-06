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
    id: "caso-estudio-00",
    number: "00",
    title: "Caso de estudio: Gabinete La Buena Suerte",
    isCaseStudy: true,
    description:
      "Web desde cero para Juan Medina (Gabinete La Buena Suerte): SEO técnico, Google Ads y corrección de un bug de tracking CSP que bloqueaba las conversiones. Lighthouse 100/100/100/100. Entre los primeros resultados de Google Maps buscando «gabinete tarot». Google Business Profile con 32 reseñas a 5.0.",
    descriptionEn:
      "Website from scratch for Juan Medina (Gabinete La Buena Suerte): technical SEO, Google Ads and fix of a CSP tracking bug that was silently blocking conversions. Lighthouse 100/100/100/100. Among the top Google Maps results searching «gabinete tarot». Google Business Profile with 32 reviews at 5.0.",
    details:
      "Desarrollo completo en HTML, CSS y JavaScript puros — sin frameworks. Optimización a Lighthouse 100/100/100/100, configuración de Google Ads (Smart Campaign) desde cero, y diagnóstico de un problema real de tracking (conflicto gtag + CSP) que bloqueaba las conversiones — corregido con antes/después verificable. Reclamación de directorios NAP en curso.",
    stack: ["HTML", "CSS", "JavaScript", "SEO técnico", "Google Ads", "Lighthouse 100/100/100/100"],
    link: "/proyectos/gabinete-la-buena-suerte",
  },
  {
    id: "lotusblack-ecommerce",
    number: "01",
    title: "Lotusblack E-commerce",
    description:
      "E-commerce fullstack desplegado con arquitectura real de producción, CI/CD y contenedores.",
    descriptionEn:
      "Fullstack e-commerce deployed with real production architecture, CI/CD, and containers.",
    stack: ["Laravel", "React", "Docker", "AWS EC2", "PostgreSQL"],
    link: "https://github.com/ItsBreo/tienda-magic",
  },
  {
    id: "zero-trust-edge",
    number: "02",
    title: "Zero-Trust Edge API",
    description:
      "API Gateway Serverless en el Edge. Protegida por JWT efímeros, políticas WAF y mitigación SQLi por diseño.",
    descriptionEn:
      "Serverless API Gateway at the Edge. Protected by ephemeral JWTs, WAF policies, and SQLi mitigation by design.",
    stack: ["Cloudflare Workers", "Hono.js", "D1 SQLite"],
    link: "https://github.com/AzaelReyesMartel-1ASIR", 
  },
  {
    id: "openbio-waas",
    number: "03",
    title: "OpenBio & WaaS Console",
    description:
      "Plataforma Link-in-Bio con panel de administración privado. Drag & Drop nativo y estado optimista.",
    descriptionEn:
      "Link-in-Bio platform with private admin panel. Native Drag & Drop and optimistic state.",
    stack: ["React 19", "Zustand", "TailwindCSS"],
    link: "https://github.com/AzaelReyesMartel-1ASIR/dashboard-waas",
  },
  {
    id: "portfolio-web",
    number: "04",
    title: "Portfolio Profesional",
    description:
      "Portfolio personal orientado a conversión con foco en backend, sistemas y despliegue.",
    descriptionEn:
      "Conversion-oriented personal portfolio focused on backend, systems, and deployment.",
    stack: ["Astro", "TypeScript", "Tailwind CSS"],
    link: "https://github.com/AzaelReyesMartel-1ASIR/portfolio-web",
  },
  {
    id: "shopping-cart-e2e",
    number: "05",
    title: "Carrito & E2E Testing",
    description:
      "Aplicación de carrito con cobertura de pruebas end-to-end y enfoque en QA automatizado.",
    descriptionEn:
      "Shopping cart application with end-to-end testing coverage and automated QA focus.",
    stack: ["JavaScript", "Selenium", "QA"],
    link: "https://github.com/AzaelReyesMartel-1ASIR/shopping-cart-js",
  },
] as const;
