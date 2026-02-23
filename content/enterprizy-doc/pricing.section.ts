import { Section } from "../models/content.types";

export const pricingSection: Section = {
  name: "pricing",
  label: {
    en: "Pricing",
    fr: "Tarifs",
    es: "Precios"
  },
  enabled: true,
  renderAs: "pricing",
  title: {
    en: "Simple, Transparent ERP Pricing",
    fr: "Tarification ERP Simple et Transparente",
    es: "Precios ERP Simples y Transparentes"
  },
  subtitle: {
    en: "Pay only for the modules you need. Scale as you grow.",
    fr: "Payez uniquement les modules dont vous avez besoin. Évoluez avec votre croissance.",
    es: "Pague solo los módulos que necesita. Escale a medida que crece."
  },
  summary: {
    en: "Start with essential business functions and add modules as your requirements evolve. All plans include updates, security patches, and technical support.",
    fr: "Commencez avec les fonctions essentielles et ajoutez des modules selon l'évolution de vos besoins. Tous les plans incluent les mises à jour, correctifs de sécurité et support technique.",
    es: "Comience con funciones esenciales y agregue módulos según evolucionen sus necesidades. Todos los planes incluyen actualizaciones, parches de seguridad y soporte técnico."
  },
  content: {
    en: "No hidden fees. Cancel anytime. All prices are monthly and include VAT.",
    fr: "Pas de frais cachés. Annulation à tout moment. Tous les prix sont mensuels et incluent la TVA.",
    es: "Sin tarifas ocultas. Cancela en cualquier momento. Todos los precios son mensuales e incluyen IVA."
  },
  subsections: [
    {
      name: "starter",
      enabled: true,
      renderAs: "cards",
      title: {
        en: "Starter",
        fr: "Starter",
        es: "Starter"
      },
      subtitle: {
        en: "49€",
        fr: "49€",
        es: "49€"
      },
      content: {
        en: "Perfect for small businesses starting their digital transformation",
        fr: "Parfait pour les petites entreprises débutant leur transformation digitale",
        es: "Perfecto para pequeñas empresas que inician su transformación digital"
      },
      description: {
        en: "Essential Business Modules:\n• CRM Management\n• Website & E-commerce\n• Sales Automation\n\nIncludes:\n• Up to 5 users\n• 10GB storage\n• Basic reporting\n• Email support\n• Monthly updates",
        fr: "Modules Essentiels :\n• Gestion CRM\n• Site Web & E-commerce\n• Automatisation des Ventes\n\nInclus :\n• Jusqu'à 5 utilisateurs\n• 10GB de stockage\n• Reporting de base\n• Support email\n• Mises à jour mensuelles",
        es: "Módulos Esenciales:\n• Gestión CRM\n• Sitio Web & Comercio Electrónico\n• Automatización de Ventas\n\nIncluye:\n• Hasta 5 usuarios\n• 10GB de almacenamiento\n• Informes básicos\n• Soporte por email\n• Actualizaciones mensuales"
      },
      callToActions: [
        {
          text: {
            en: "Start Free 14-Day Trial",
            fr: "Essai Gratuit 14 Jours",
            es: "Prueba Gratuita 14 Días"
          },
          url: "/free-trial",
          name: "starter-plan"
        }
      ],
      targetDate: undefined
    },
    {
      name: "business",
      enabled: true,
      renderAs: "cards",
      title: {
        en: "Business",
        fr: "Business",
        es: "Business"
      },
      subtitle: {
        en: "99€",
        fr: "99€",
        es: "99€"
      },
      content: {
        en: "Ideal for growing companies with complex operations",
        fr: "Idéal pour les entreprises en croissance avec des opérations complexes",
        es: "Ideal para empresas en crecimiento con operaciones complejas"
      },
      description: {
        en: "All Starter modules PLUS:\n• Accounting & Finance\n• Inventory Management\n\nAdditional features:\n• Up to 20 users\n• 50GB storage\n• Advanced analytics\n• Priority support\n• API access\n• Custom dashboards\n• Weekly updates",
        fr: "Tous les modules Starter PLUS :\n• Comptabilité & Finance\n• Gestion des Stocks\n\nFonctionnalités additionnelles :\n• Jusqu'à 20 utilisateurs\n• 50GB de stockage\n• Analytics avancés\n• Support prioritaire\n• Accès API\n• Tableaux de bord personnalisés\n• Mises à jour hebdomadaires",
        es: "Todos los módulos Starter MÁS:\n• Contabilidad & Finanzas\n• Gestión de Inventario\n\nCaracterísticas adicionales:\n• Hasta 20 usuarios\n• 50GB de almacenamiento\n• Analíticas avanzadas\n• Soporte prioritario\n• Acceso API\n• Paneles personalizados\n• Actualizaciones semanales"
      },
      callToActions: [
        {
          text: {
            en: "Get Business Plan",
            fr: "Obtenir le Plan Business",
            es: "Obtener Plan Business"
          },
          url: "/business-plan",
          name: "business-plan"
        }
      ],
      targetDate: undefined
    },
    {
      name: "enterprise",
      enabled: true,
      renderAs: "cards",
      title: {
        en: "Enterprise",
        fr: "Enterprise",
        es: "Enterprise"
      },
      subtitle: {
        en: "199€",
        fr: "199€",
        es: "199€"
      },
      content: {
        en: "Complete ERP solution for large organizations",
        fr: "Solution ERP complète pour les grandes organisations",
        es: "Solución ERP completa para grandes organizaciones"
      },
      description: {
        en: "All Business modules PLUS:\n• Manufacturing Management\n• Project Management\n\nEnterprise features:\n• Unlimited users\n• 500GB+ storage\n• Real-time BI\n• Dedicated account manager\n• 24/7 phone support\n• Custom integrations\n• On-premise option\n• SLA 99.9% uptime\n• Daily updates & hotfixes",
        fr: "Tous les modules Business PLUS :\n• Gestion de la Production\n• Gestion de Projets\n\nFonctionnalités Entreprise :\n• Utilisateurs illimités\n• 500GB+ de stockage\n• BI temps réel\n• Gestionnaire de compte dédié\n• Support téléphone 24/7\n• Intégrations personnalisées\n• Option on-premise\n• SLA 99.9% disponibilité\n• Mises à jour quotidiennes & correctifs",
        es: "Todos los módulos Business MÁS:\n• Gestión de Manufactura\n• Gestión de Proyectos\n\nCaracterísticas Enterprise:\n• Usuarios ilimitados\n• 500GB+ almacenamiento\n• BI tiempo real\n• Gestor de cuenta dedicado\n• Soporte teléfono 24/7\n• Integraciones personalizadas\n• Opción on-premise\n• SLA 99.9% disponibilidad\n• Actualizaciones diarias & hotfixes"
      },
      callToActions: [
        {
          text: {
            en: "Schedule Enterprise Demo",
            fr: "Planifier Démo Enterprise",
            es: "Programar Demo Enterprise"
          },
          url: "/enterprise-demo",
          name: "enterprise-plan"
        }
      ],
      targetDate: undefined
    }
  ],
  targetDate: undefined
};