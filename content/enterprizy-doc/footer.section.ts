import { FatFooter } from "../models/content.types";

export const fatFooter: FatFooter = {
    sections: [
      {
        title: {
          en: "Company",
          fr: "Entreprise",
          es: "Empresa"
        },
        items: [
          {
            label: {
              en: "About Us",
              fr: "À propos de nous",
              es: "Sobre nosotros"
            },
            link: "/about",
            enabled: true
          },
          {
            label: {
              en: "Careers",
              fr: "Carrières",
              es: "Carreras"
            },
            link: "/careers",
            enabled: true
          }
        ],
        enabled: true
      },
      {
        title: {
          en: "Legal",
          fr: "Mentions légales",
          es: "Legal"
        },
        items: [
          {
            label: {
              en: "Privacy Policy",
              fr: "Politique de confidentialité",
              es: "Política de privacidad"
            },
            link: "/privacy-policy",
            enabled: true
          },
          {
            label: {
              en: "Terms of Use",
              fr: "Conditions d'utilisation",
              es: "Términos de uso"
            },
            link: "/terms",
            enabled: true
          }
        ],
        enabled: true
      },
      {
        title: {
          en: "Follow Us",
          fr: "Suivez-nous",
          es: "Síganos"
        },
        items: [
          {
            label: {
              en: "Facebook",
              fr: "Facebook",
              es: "Facebook"
            },
            link: "https://www.facebook.com",
            enabled: true,
            iconCss: "text-2xl"
          },
          {
            label: {
              en: "LinkedIn",
              fr: "LinkedIn",
              es: "LinkedIn"
            },
            link: "https://www.linkedin.com",
            enabled: true,
            iconCss: "text-2xl"
          },
          {
            label: {
              en: "Twitter",
              fr: "Twitter",
              es: "Twitter"
            },
            link: "https://www.twitter.com",
            enabled: true,
            iconCss: "text-2xl"
          }
        ],
        enabled: true
      }
    ]
  };
  