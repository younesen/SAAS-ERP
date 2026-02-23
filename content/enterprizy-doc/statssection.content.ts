import { Section } from "../models/content.types";

export const statsSection: Section = {
  name: "stats",
  enabled: true,
  renderAs: "statssection",
  label: {
    en: "Statistics",
    fr: "Statistiques",
    es: "Estadísticas"
  },
  title: {
    en: " Measurable Impact on Your Business",
    fr: " Impact Mesurable Sur Votre Business",
    es: " Impacto Medible en Su Negocio"
  },
  subtitle: {
    en: "Concrete results that transform your business",
    fr: "Des résultats concrets qui transforment votre entreprise",
    es: "Resultados concretos que transforman su empresa"
  },
  content: {
    en: "Discover the tangible benefits of our AI Business Agents platform",
    fr: "Découvrez les bénéfices tangibles de notre plateforme d'Agents IA",
    es: "Descubra los beneficios tangibles de nuestra plataforma de Agentes IA"
  },
  subsections: [
    {
      name: "productivity",
      title: {
        en: "+300%",
        fr: "+300%",
        es: "+300%"
      },
      content: {
        en: "Productivity",
        fr: "Productivité",
        es: "Productividad"
      },
      targetDate: undefined,
      imageUrl: ""
    },
    {
      name: "costs",
      title: {
        en: "-65%",
        fr: "-65%",
        es: "-65%"
      },
      content: {
        en: "Costs",
        fr: "Coûts",
        es: "Costos"
      },
      targetDate: undefined,
      imageUrl: ""
    },
    {
      name: "support",
      title: {
        en: "24/7",
        fr: "24/7",
        es: "24/7"
      },
      content: {
        en: "Support",
        fr: "Support",
        es: "Soporte"
      },
      targetDate: undefined,
      imageUrl: ""
    },
    {
      name: "uptime",
      title: {
        en: "99.9%",
        fr: "99.9%",
        es: "99.9%"
      },
      content: {
        en: "Uptime",
        fr: "Uptime",
        es: "Tiempo activo"
      },
      targetDate: undefined,
      imageUrl: ""
    },
    {
      name: "conversion",
      title: {
        en: "+45%",
        fr: "+45%",
        es: "+45%"
      },
      content: {
        en: "Conversion",
        fr: "Conversion",
        es: "Conversión"
      },
      targetDate: undefined,
      imageUrl: ""
    },
    {
      name: "deployment",
      title: {
        en: "<5min",
        fr: "<5min",
        es: "<5min"
      },
      content: {
        en: "Deployment",
        fr: "Déploiement",
        es: "Despliegue"
      },
      targetDate: undefined,
      imageUrl: ""
    }
  ],
  targetDate: undefined,
  imageUrl: ""
};