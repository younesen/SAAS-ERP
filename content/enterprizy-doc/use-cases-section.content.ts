import { Section } from "../models/content.types";

export const useCasesSection: Section = {
  name: "use-cases",
  enabled: true,
  renderAs: "use-cases",
  label: {
    en: "Use Cases",
    fr: "Cas d'Utilisation", 
    es: "Casos de Uso"
  },
  title: {
    en: "Industry-Specific Solutions",
    fr: "Solutions par Secteur d'Activité",
    es: "Soluciones por Sector"
  },
  subtitle: {
    en: "Tailored AI agents for your business domain",
    fr: "Des agents IA adaptés à votre domaine d'activité",
    es: "Agentes IA adaptados a su dominio empresarial"
  },
  content: {
    en: "Discover how our AI Business Agents transform operations across different industries",
    fr: "Découvrez comment nos Agents IA transforment les opérations dans différents secteurs",
    es: "Descubra cómo nuestros Agentes IA transforman las operaciones en diferentes sectores"
  },
  subsections: [
    {
      name: "banking",
      title: {
        en: "🏦 Banking Sector",
        fr: "🏦 Secteur Bancaire",
        es: "🏦 Sector Bancario"
      },
      content: {
        en: "Financial services automation and risk management",
        fr: "Automatisation des services financiers et gestion des risques",
        es: "Automatización de servicios financieros y gestión de riesgos"
      },
      description: {
        en: "• Risk analysis\n• Fraud detection\n• Financial advisory\n• Compliance monitoring\n• Customer onboarding",
        fr: "• Analyse des risques\n• Détection de fraude\n• Conseil financier\n• Surveillance conformité\n• Intégration clients",
        es: "• Análisis de riesgos\n• Detección de fraude\n• Asesoramiento financiero\n• Monitoreo de cumplimiento\n• Incorporación de clientes"
      },
      targetDate: undefined,
      imageUrl: ""
    },
    {
      name: "retail",
      title: {
        en: "🛒 Retail Sector",
        fr: "🛒 Secteur Retail",
        es: "🛒 Sector Minorista"
      },
      content: {
        en: "Customer experience and inventory optimization",
        fr: "Expérience client et optimisation des stocks",
        es: "Experiencia del cliente y optimización de inventario"
      },
      description: {
        en: "• Customer support\n• Product recommendations\n• Stock management\n• Personalized marketing\n• Sales forecasting",
        fr: "• Support client\n• Recommandations produits\n• Gestion des stocks\n• Marketing personnalisé\n• Prévisions des ventes",
        es: "• Soporte al cliente\n• Recomendaciones de productos\n• Gestión de stock\n• Marketing personalizado\n• Pronósticos de ventas"
      },
      targetDate: undefined,
      imageUrl: ""
    },
    {
      name: "healthcare",
      title: {
        en: "🏥 Healthcare",
        fr: "🏥 Santé",
        es: "🏥 Salud"
      },
      content: {
        en: "Medical services and patient care automation",
        fr: "Services médicaux et automatisation des soins patients",
        es: "Servicios médicos y automatización del cuidado de pacientes"
      },
      description: {
        en: "• Patient support\n• Appointment management\n• Medical analysis\n• Treatment monitoring\n• Medical records",
        fr: "• Support patients\n• Gestion rendez-vous\n• Analyse médicale\n• Surveillance traitements\n• Dossiers médicaux",
        es: "• Soporte a pacientes\n• Gestión de citas\n• Análisis médico\n• Monitoreo de tratamientos\n• Registros médicos"
      },
      targetDate: undefined,
      imageUrl: ""
    },
    {
      name: "manufacturing",
      title: {
        en: "🏭 Manufacturing Industry",
        fr: "🏭 Industrie Manufacturière",
        es: "🏭 Industria Manufacturera"
      },
      content: {
        en: "Production optimization and supply chain management",
        fr: "Optimisation production et gestion supply chain",
        es: "Optimización de producción y gestión de cadena de suministro"
      },
      description: {
        en: "• Production optimization\n• Predictive maintenance\n• Supply chain management\n• Quality control\n• Logistics planning",
        fr: "• Optimisation production\n• Maintenance prédictive\n• Gestion supply chain\n• Contrôle qualité\n• Planification logistique",
        es: "• Optimización de producción\n• Mantenimiento predictivo\n• Gestión cadena suministro\n• Control de calidad\n• Planificación logística"
      },
      targetDate: undefined,
      imageUrl: ""
    }
  ],
  targetDate: undefined,
  imageUrl: ""
};