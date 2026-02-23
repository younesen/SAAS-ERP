import { MenuItem } from "../models/content.types";

export const topMenuItems: MenuItem[] = [
    {
      label: {
        en: "Home",
        fr: "Accueil",
        es: "Inicio"
      },
      link: "/",
      enabled: true
    },
    {
      label: {
        en: "Features",
        fr: "Fonctionnalités",
        es: "Características" 
      },
      link: "#features",
      enabled: true
    },
    {
      label: {
        en: "Pricing",
        fr: "Tarification",
        es: "Precios"
      },
      link: "#pricing",
      enabled: true
    },
    {
      label: {
        en: "Testimonials",
        fr: "Témoignages",
        es: "Testimonios"
      },
      link: "#testimonials",
      enabled: true
    },
    {
      label: {
        en: "Contact",
        fr: "Contact",
        es: "Contacto"
      },
      link: "#contact",
      enabled: true
    }
  ];
  