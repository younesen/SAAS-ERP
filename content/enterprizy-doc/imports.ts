 import { inferFromAcceptedLanguages } from "../models/infer-language";
import { contactSection } from "./contact.section";
import { featuresSection } from "./feature-sn.sectior";
import { fatFooter } from "./footer.section";
import { heroSection } from "./hero.section";
import { pricingSection } from "./pricing.section";
import { topMenuItems } from "./topnav.menu";
import { statsSection } from "./statssection.content";
import { useCasesSection } from "./use-cases-section.content";

export function getMainPageContent(lang: string) {
  let content = {
    topMenus: topMenuItems,
    sections: [
      heroSection,
      featuresSection,
      pricingSection, 
      contactSection,
      statsSection,
      useCasesSection,
    ], 
    footer: fatFooter,
  };
 
  inferFromAcceptedLanguages(lang, content);
  return content;
}
