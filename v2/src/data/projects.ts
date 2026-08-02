export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  isCaseStudy?: boolean;
  description: string;
  descriptionEn?: string;
  stack: readonly string[];
  link: string;
}

export const PROJECTS: readonly ProjectItem[] = [
  {
    id: "gabinete-bienestar",
    number: "00",
    title: "Gabinete de Bienestar Local",
    isCaseStudy: true,
    description:
      "Rediseño completo de web existente sin criterio técnico. HTML/CSS/JS puro para maximizar rendimiento en móvil. SEO técnico, Google Ads desde cero y tracking de conversiones (gtag + CSP fix).",
    descriptionEn:
      "Complete redesign of an existing website built without technical criteria. Pure HTML/CSS/JS to maximize mobile performance. Technical SEO, Google Ads from scratch and conversion tracking (gtag + CSP fix).",
    stack: ["HTML", "CSS", "JS", "Google Ads", "gtag", "CSP"],
    link: "/proyectos/gabinete-bienestar", 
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
    link: "https://github.com/AzaelReyesMartel-1ASIR", // placeholder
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
