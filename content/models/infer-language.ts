import { I18nContent } from "./content.types";

const defs = ["en", "fr", "es", "ar"];

const i18nAttrs = ["title", "content", "subtitle", "label", "text", "summary", "description"];

export function inferFromAcceptedLanguages(
  acceptLanguages: string,
  data: Object
) { 
  let langs = parseAcceptLanguage(acceptLanguages);
  inferLang(langs, data);
}

function parseAcceptLanguage(acceptLanguage: string): string[] {
  return acceptLanguage
    .split(",")
    .map((lang) => {
      const parts = lang.split(";q=");
      return {
        lang: parts[0].trim(),
        quality: parts[1] ? parseFloat(parts[1]) : 1,
      };
    })
    .sort((a, b) => b.quality - a.quality)
    .map((item) => item.lang);
}

function inferLang(langs: string[], data: Object) {
  for (let key of Object.keys(data)) {
    if (data[key] instanceof Object) {
      if (i18nAttrs.includes(key)) {
        inferContentLang(langs, data[key]);
      } else {
        inferLang(langs, data[key]);
      }
    }
  }
}



function inferContentLang(langs: string[], content: I18nContent) {
  for (const lang of langs) {
    if (Object.keys(content).includes(lang)) {
      content["def"] = content[lang];
      return;
    }
  }
  if (!content["def"]) {
    const firstAvailableLang = defs.find((key) => content[key]);
    if (firstAvailableLang) {
      content["def"] = content[firstAvailableLang];
    }
  }
}
