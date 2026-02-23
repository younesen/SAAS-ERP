import { Section } from "../models/content.types";

export const heroSection: Section = {
  name: "hero",
  enabled: true,
  renderAs: "hero",
  label: {
    en: "Home",
    fr: "Accueil",
    es: "Casa",
  },
  title: {
    en: "Next-Generation ERP for Modern Businesses",
    fr: "ERP Nouvelle Génération pour les Entreprises Modernes",
    es: "ERP de Próxima Generación para Empresas Modernas",
  },
  subtitle: {
    en: "Complete Business Management Suite: CRM, Website, Sales, Accounting, Inventory, Manufacturing & Projects",
    fr: "Suite complète de gestion d'entreprise : CRM, Site Web, Ventes, Comptabilité, Inventaire, Production & Projets",
    es: "Suite completa de gestión empresarial: CRM, Sitio Web, Ventas, Contabilidad, Inventario, Manufactura & Proyectos",
  },
  content: {
    en: "Unify all your business operations in one powerful platform. From customer management to manufacturing control, our integrated ERP solution streamlines every aspect of your company.",
    fr: "Unifiez toutes vos opérations commerciales dans une seule plateforme puissante. De la gestion clients au contrôle de production, notre solution ERP intégrée rationalise chaque aspect de votre entreprise.",
    es: "Unifique todas sus operaciones comerciales en una sola plataforma poderosa. Desde la gestión de clientes hasta el control de manufactura, nuestra solución ERP integrada optimiza cada aspecto de su empresa.",
  },

  description: {
    "en": "Our comprehensive ERP system seamlessly integrates CRM, e-commerce website, sales automation, precise accounting, real-time inventory management, manufacturing optimization, and project tracking - all in a single, unified platform that grows with your business.",
    "fr": "Notre système ERP complet intègre de manière transparente le CRM, le site e-commerce, l'automatisation des ventes, la comptabilité précise, la gestion d'inventaire en temps réel, l'optimisation de la production et le suivi des projets - le tout dans une plateforme unifiée qui évolue avec votre entreprise.",
    "es": "Nuestro sistema ERP integral integra perfectamente CRM, sitio web de comercio electrónico, automatización de ventas, contabilidad precisa, gestión de inventario en tiempo real, optimización de manufactura y seguimiento de proyectos - todo en una plataforma unificada que crece con su empresa."
  },

  summary: {
    "en": "Designed for businesses seeking operational excellence, our ERP platform eliminates data silos, automates workflows, and provides real-time visibility across all departments including sales, finance, operations, and production.",
    "fr": "Conçue pour les entreprises recherchant l'excellence opérationnelle, notre plateforme ERP élimine les silos de données, automatise les flux de travail et fournit une visibilité en temps réel dans tous les départements, y compris les ventes, la finance, les opérations et la production.",
    "es": "Diseñada para empresas que buscan la excelencia operativa, nuestra plataforma ERP elimina los silos de datos, automatiza los flujos de trabajo y proporciona visibilidad en tiempo real en todos los departamentos, incluyendo ventas, finanzas, operaciones y producción."
  },

  subsections: [
    {
      visual: { type: "image", url: "/medias/erp-crm.png" },
      name: "erp-crm",
      title: {
        en: "Integrated CRM",
        fr: "CRM Intégré",
        es: "CRM Integrado",
      },
      subtitle: {
        en: "Manage customer relationships and sales pipeline",
        fr: "Gérez les relations clients et le pipeline des ventes",
        es: "Gestione relaciones con clientes y pipeline de ventas",
      },
      targetDate: undefined,
      imageUrl: ""
    },
    {
      visual: { type: "image", url: "/medias/erp-website.png" },
      name: "erp-website",
      title: {
        en: "E-commerce & Website",
        fr: "E-commerce & Site Web",
        es: "Comercio Electrónico & Sitio Web",
      },
      subtitle: {
        en: "Online store integrated with inventory and CRM",
        fr: "Boutique en ligne intégrée à l'inventaire et au CRM",
        es: "Tienda en línea integrada con inventario y CRM",
      },
      targetDate: undefined,
      imageUrl: ""
    },
    {
      visual: { type: "image", url: "/medias/erp-sales.png" },
      name: "erp-sales",
      title: {
        en: "Sales Automation",
        fr: "Automatisation des Ventes",
        es: "Automatización de Ventas",
      },
      subtitle: {
        en: "Quotes, orders, invoices and commission tracking",
        fr: "Devis, commandes, factures et suivi des commissions",
        es: "Cotizaciones, pedidos, facturas y seguimiento de comisiones",
      },
      targetDate: undefined,
      imageUrl: ""
    },
    {
      visual: { type: "image", url: "/medias/erp-accounting.png" },
      name: "erp-accounting",
      title: {
        en: "Financial Management",
        fr: "Gestion Financière",
        es: "Gestión Financiera",
      },
      subtitle: {
        en: "Accounting, budgeting, reporting and compliance",
        fr: "Comptabilité, budgétisation, reporting et conformité",
        es: "Contabilidad, presupuestación, informes y cumplimiento",
      },
      targetDate: undefined,
      imageUrl: ""
    },
    {
      visual: { type: "image", url: "/medias/erp-inventory.png" },
      name: "erp-inventory",
      title: {
        en: "Inventory Control",
        fr: "Contrôle des Stocks",
        es: "Control de Inventario",
      },
      subtitle: {
        en: "Real-time stock tracking and warehouse management",
        fr: "Suivi des stocks en temps réel et gestion d'entrepôt",
        es: "Seguimiento de inventario en tiempo real y gestión de almacén",
      },
      targetDate: undefined,
      imageUrl: ""
    },
    {
      visual: { type: "image", url: "/medias/erp-manufacturing.png" },
      name: "erp-manufacturing",
      title: {
        en: "Manufacturing Suite",
        fr: "Suite de Production",
        es: "Suite de Manufactura",
      },
      subtitle: {
        en: "Production planning, quality control and maintenance",
        fr: "Planification de production, contrôle qualité et maintenance",
        es: "Planificación de producción, control de calidad y mantenimiento",
      },
      targetDate: undefined,
      imageUrl: ""
    },
    {
      visual: { type: "image", url: "/medias/erp-projects.png" },
      name: "erp-projects",
      title: {
        en: "Project Management",
        fr: "Gestion de Projets",
        es: "Gestión de Proyectos",
      },
      subtitle: {
        en: "Resource planning, time tracking and collaboration",
        fr: "Planification des ressources, suivi du temps et collaboration",
        es: "Planificación de recursos, seguimiento de tiempo y colaboración",
      },
      targetDate: undefined,
      imageUrl: ""
    },
    {
      visual: {
        type: "video", 
        url: "http://localhost:3000/medias/slider5.mp4"
      },
      name: "erp-dashboard",
      title: {
        en: "Unified Dashboard",
        fr: "Tableau de Bord Unifié",
        es: "Panel de Control Unificado",
      },
      subtitle: {
        en: "Real-time business intelligence across all modules",
        fr: "Business intelligence en temps réel sur tous les modules",
        es: "Inteligencia empresarial en tiempo real en todos los módulos",
      },
      targetDate: undefined,
      imageUrl: ""
    },
  ],
  callToActions: [
    {
      text: {
        en: "Request a Personalized Demo",
        fr: "Demander une démo personnalisée",
        es: "Solicitar una demostración personalizada",
      },
      url: "/demo",
      name: "demo",
    },
    {
      text: {
        en: "Explore Modules",
        fr: "Explorer les modules",
        es: "Explorar módulos",
      },
      url: "#modules",
      name: "modules",
    },
  ],
  targetDate: undefined,
  imageUrl: ""
};