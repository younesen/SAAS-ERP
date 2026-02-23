import { Section } from "../models/content.types";

export const featuresSection: Section = {
  name: "features",
  label: {
    en: "Features",
    fr: "Fonctionnalités",
    es: "Características",
  },
  enabled: true,
  renderAs: "features",
  title: { 
    en: "Snapshoots",
    fr: "Fonctionnalités Clés",
    es: "Características Clave",
  },
  subtitle: {
    en: "Discover how our solution transforms your signature processes.",
    fr: "Découvrez comment notre solution transforme vos processus de signature.",
    es: "Descubre cómo nuestra solución transforma sus procesos de firma.",
  },
  callToActions: [
    {
      text: {
        en: "Try Free",
        fr: "Essayer Gratuitement",
        es: "Prueba Gratis",
      },
      url: "/demo",
      name: "try-free",
    },
  ],
  subsections: [
    {
      name: "Confirm-Validation",
      icon: "fa  fa-clipboard-check", // Font Awesome icon name
      enabled: true,
      renderAs: "cards",
      imageUrl: "http://localhost:3000/medias/confirmation-validation.png",
      title: {
        en: "Collaboration on Signature Books",
        fr: "Collaboration sur les parapheurs",
        es: "Colaboración en libros de firmas",
      },
      content: {
        en: "Work together with signature books and optimize collaboration.",
        fr: "Travaillez ensemble avec des parapheurs et optimisez la collaboration.",
        es: "Trabaje en conjunto con libros de firmas y optimice la colaboración.",
      },
    },
    {
      name: "Signature-Express",
      icon: "fa fa-check-circle",
      enabled: true,
      renderAs: "cards",
      imageUrl: "http://localhost:3000/medias/signature-express.png",
      title: {
        en: "Validation Workflow",
        fr: "Workflow de validation",
        es: "Flujo de trabajo de validación",
      },
      content: {
        en: "Automate the validation and publication of your documents.",
        fr: "Automatisez la validation et la publication de vos documents.",
        es: "Automatice la validación y publicación de sus documentos.",
      },
      targetDate: undefined,
    },
    {
      name: "Parapheur",
      icon: "fa fa-cogs",
      enabled: true,
      renderAs: "cards",
      imageUrl: "http://localhost:3000/medias/parapheur.png",
      title: {
        en: "API Integration",
        fr: "Intégration API",
        es: "Integración de API",
      },
      content: {
        en: "Connect your systems with robust APIs (REST, SOAP, CMIS).",
        fr: "Connectez vos systèmes avec des API robustes (REST, SOAP, CMIS).",
        es: "Conecte sus sistemas con APIs robustas (REST, SOAP, CMIS).",
      },
      targetDate: undefined,
    },
    {
      name: "Document",
      icon: "fa fa-file",
      enabled: true,
      renderAs: "cards",
      imageUrl: "http://localhost:3000/medias/confirm-validation.png",
      title: {
        en: "API Integration",
        fr: "Intégration API",
        es: "Integración de API",
      },
      content: {
        en: "Connect your systems with robust APIs (REST, SOAP, CMIS).",
        fr: "Connectez vos systèmes avec des API robustes (REST, SOAP, CMIS).",
        es: "Conecte sus sistemas con APIs robustas (REST, SOAP, CMIS).",
      },
      targetDate: undefined,
    },
    {
      name: "Modele-Parapheur",
      icon: "fa fa-file",
      enabled: true,
      renderAs: "cards",
      imageUrl: "http://localhost:3000/medias/confirm-validation.png",
      title: {
        en: "API Integration",
        fr: "Intégration API",
        es: "Integración de API",
      },
      content: {
        en: "Connect your systems with robust APIs (REST, SOAP, CMIS).",
        fr: "Connectez vos systèmes avec des API robustes (REST, SOAP, CMIS).",
        es: "Conecte sus sistemas con APIs robustas (REST, SOAP, CMIS).",
      },
      targetDate: undefined,
    },
    {
      name: "Contact",
      icon: "fa fa-address-book",
      enabled: true,
      renderAs: "cards",
      imageUrl: "http://localhost:3000/medias/contact.png",
      title: {
        en: "Contact Management",
        fr: "Gestion des contacts",
        es: "Gestión de contactos",
      },
      content: {
        en: "Manage all your contacts in one place.",
        fr: "Gérez tous vos contacts en un seul endroit.",
        es: "Gestione todos sus contactos en un solo lugar.",
      },
    },
    {
      name: "Courrier",
      icon: "fa fa-envelope",
      enabled: true,
      renderAs: "cards",
      imageUrl: "http://localhost:3000/medias/courrier.png",
      title: {
        en: "Mail Management",
        fr: "Gestion du courrier",
        es: "Gestión de correos",
      },
      content: {
        en: "Organize and track your mail with ease.",
        fr: "Organisez et suivez votre courrier facilement.",
        es: "Organice y siga sus correos fácilmente.",
      },
    },
    {
      name: "Site",
      icon: "fa fa-building",
      enabled: true,
      renderAs: "cards",
      imageUrl: "http://localhost:3000/medias/site.png",
      title: {
        en: "Site Management",
        fr: "Gestion des sites",
        es: "Gestión de sitios",
      },
      content: {
        en: "Manage multiple sites seamlessly.",
        fr: "Gérez plusieurs sites de manière transparente.",
        es: "Gestione múltiples sitios sin problemas.",
      },
    },
    {
      name: "Notification",
      icon: "fa fa-bell",
      enabled: true,
      renderAs: "cards",
      imageUrl: "http://localhost:3000/medias/notifications.png",
      title: {
        en: "Notifications",
        fr: "Notifications",
        es: "Notificaciones",
      },
      content: {
        en: "Stay updated with timely notifications.",
        fr: "Restez informé avec des notifications en temps opportun.",
        es: "Manténgase actualizado con notificaciones oportunas.",
      },
    },
    {
      name: "Report",
      icon: "fa fa-chart-bar",
      enabled: true,
      renderAs: "cards",
      imageUrl: "http://localhost:3000/medias/report.png",
      title: {
        en: "Reporting",
        fr: "Rapports",
        es: "Informes",
      },
      content: {
        en: "Generate detailed reports for analysis.",
        fr: "Générez des rapports détaillés pour l'analyse.",
        es: "Genere informes detallados para el análisis.",
      },
    },
    {
      name: "Fiche d'instruction",
      icon: "fa fa-file-alt",
      enabled: true,
      renderAs: "cards",
      imageUrl: "http://localhost:3000/medias/fiche-d'instruction.png",
      title: {
        en: "Instruction Sheet",
        fr: "Fiche d'instruction",
        es: "Hoja de instrucciones",
      },
      content: {
        en: "Create and manage detailed instruction sheets.",
        fr: "Créez et gérez des fiches d'instruction détaillées.",
        es: "Cree y gestione hojas de instrucciones detalladas.",
      },
    },
    {
      name: "Référentiel",
      icon: "fa fa-database",
      enabled: true,
      renderAs: "cards",
      imageUrl: "http://localhost:3000/medias/referentiel.png",
      title: {
        en: "Reference Database",
        fr: "Référentiel",
        es: "Base de datos de referencia",
      },
      content: {
        en: "Store and access reference information.",
        fr: "Stockez et accédez aux informations de référence.",
        es: "Almacene y acceda a la información de referencia.",
      },
    },
    {
      name: "Domaine",
      icon: "fa fa-globe",
      enabled: true,
      renderAs: "cards",
      imageUrl: "http://localhost:3000/medias/domaine.png",
      title: {
        en: "Domain Management",
        fr: "Gestion de domaine",
        es: "Gestión de dominio",
      },
      content: {
        en: "Manage domains and related settings.",
        fr: "Gérez les domaines et les paramètres associés.",
        es: "Gestione dominios y configuraciones relacionadas.",
      },
    },
    {
      name: "Entité",
      icon: "fa fa-sitemap",
      enabled: true,
      renderAs: "cards",
      imageUrl: "http://localhost:3000/medias/entite.png",
      title: {
        en: "Entity Management",
        fr: "Gestion des entités",
        es: "Gestión de entidades",
      },
      content: {
        en: "Define and manage organizational entities.",
        fr: "Définissez et gérez les entités organisationnelles.",
        es: "Defina y gestione entidades organizacionales.",
      },
    },
    {
      name: "Groupes",
      icon: "fa fa-users",
      enabled: true,
      renderAs: "cards",
      imageUrl: "http://localhost:3000/medias/groupes.png",
      title: {
        en: "Groups",
        fr: "Groupes",
        es: "Grupos",
      },
      content: {
        en: "Organize users into groups for streamlined management.",
        fr: "Organisez les utilisateurs en groupes pour une gestion simplifiée.",
        es: "Organice a los usuarios en grupos para una gestión simplificada.",
      },
    },
    {
      name: "Utilisateur",
      icon: "fa fa-user",
      enabled: true,
      renderAs: "cards",
      imageUrl: "http://localhost:3000/medias/utilisateur.png",
      title: {
        en: "User Management",
        fr: "Gestion des utilisateurs",
        es: "Gestión de usuarios",
      },
      content: {
        en: "Manage user profiles and permissions.",
        fr: "Gérez les profils et permissions des utilisateurs.",
        es: "Gestione perfiles de usuarios y permisos.",
      },
    },
    {
      name: "Convention",
      icon: "fa fa-handshake",
      enabled: true,
      renderAs: "cards",
      imageUrl: "http://localhost:3000/medias/convention.png",
      title: {
        en: "Agreements",
        fr: "Conventions",
        es: "Convenios",
      },
      content: {
        en: "Define and manage contractual agreements.",
        fr: "Définissez et gérez les accords contractuels.",
        es: "Defina y gestione acuerdos contractuales.",
      },
    },
    {
      name: "Partner",
      icon: "fa fa-handshake",
      enabled: true,
      renderAs: "cards",
      imageUrl: "http://localhost:3000/medias/partner.png",
      title: {
        en: "Partners",
        fr: "Partenaires",
        es: "Socios",
      },
      content: {
        en: "Manage partnerships and collaborations.",
        fr: "Gérez les partenariats et collaborations.",
        es: "Gestione asociaciones y colaboraciones.",
      },
    },
    {
      name: "Transfer",
      icon: "fa fa-exchange-alt",
      enabled: true,
      renderAs: "cards",
      imageUrl: "http://localhost:3000/medias/transfer.png",
      title: {
        en: "Transfers",
        fr: "Transferts",
        es: "Transferencias",
      },
      content: {
        en: "Handle secure data and document transfers.",
        fr: "Gérez les transferts de données et documents sécurisés.",
        es: "Gestione transferencias de datos y documentos seguros.",
      },
    },
    
    {
      name: "Médiation",
      icon: "fa fa-balance-scale",
      enabled: true,
      renderAs: "cards",
      imageUrl: "http://localhost:3000/medias/mediation.png",
      title: {
        en: "Mediation",
        fr: "Médiation",
        es: "Mediación",
      },
      content: {
        en: "Facilitate and manage mediation processes.",
        fr: "Facilitez et gérez les processus de médiation.",
        es: "Facilite y gestione procesos de mediación.",
      },
    },
    {
      name: "Configuration",
      icon: "fa fa-cog",
      enabled: true,
      renderAs: "cards",
      imageUrl: "http://localhost:3000/medias/configuration.png",
      title: {
        en: "Configuration",
        fr: "Configuration",
        es: "Configuración",
      },
      content: {
        en: "Set up and customize system configurations.",
        fr: "Configurez et personnalisez les paramètres du système.",
        es: "Configure y personalice los parámetros del sistema.",
      },
    },
    {
      name: "Filters",
      icon: "fa fa-filter",
      enabled: true,
      renderAs: "cards",
      imageUrl: "http://localhost:3000/medias/filters.png",
      title: {
        en: "Filters",
        fr: "Filtres",
        es: "Filtros",
      },
      content: {
        en: "Apply filters to refine data views.",
        fr: "Appliquez des filtres pour affiner l'affichage des données.",
        es: "Aplique filtros para refinar las vistas de datos.",
      },
    },
    {
      name: "Gateways",
      icon: "fa fa-network-wired",
      enabled: true,
      renderAs: "cards",
      imageUrl: "http://localhost:3000/medias/gateways.png",
      title: {
        en: "Gateways",
        fr: "Passerelles",
        es: "Pasarelas",
      },
      content: {
        en: "Manage network gateways for data flows.",
        fr: "Gérez les passerelles réseau pour les flux de données.",
        es: "Gestione las pasarelas de red para los flujos de datos.",
      },
    },
    {
      name: "Blocked Destination",
      icon: "fa fa-ban",
      enabled: true,
      renderAs: "cards",
      imageUrl: "http://localhost:3000/medias/blocked destination.png",
      title: {
        en: "Blocked Destinations",
        fr: "Destinations bloquées",
        es: "Destinos bloqueados",
      },
      content: {
        en: "Control and block specific destinations.",
        fr: "Contrôlez et bloquez des destinations spécifiques.",
        es: "Controle y bloquee destinos específicos.",
      },
    },
    
    
    
 
  ],
  targetDate: undefined,
  imageUrl: ""
};
