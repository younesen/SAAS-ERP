import { Section } from "../models/content.types";

export const contactSection: Section = {
  name: "contact",
  enabled: true,
  renderAs: "contact",
  title: {
    en: "Let's Stay in Touch",
    fr: "Restons en Contact",
    es: "Mantengámonos en Contacto"
  },
  subtitle: {
    en: "Contact us to learn more about our solution",
    fr: "Contactez-nous pour en savoir plus sur notre solution",
    es: "Contáctenos para obtener más información sobre nuestra solución"
  },
  callToActions: [
    {
      text: {
        en: "Submit",
        fr: "Envoyer",
        es: "Enviar"
      },
      url: "#",
      name: "contact"
    },
    {
      text: {
        en: "Request a free trial",
        fr: "Demander un essai gratuit",
        es: "Solicitar una prueba gratuita"
      },
      url: "#",
      name: "free-trial"
    },
    {
      text: {
        en: "Request an appointment",
        fr: "Demander un rendez-vous",
        es: "Solicitar una cita"
      },
      url: "#",
      name: "appointment"
    }
  ],
  targetDate: undefined
};
  