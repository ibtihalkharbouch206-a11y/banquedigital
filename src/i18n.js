import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import fr from "./locales/fr.json";
import en from "./locales/en.json";
import ar from "./locales/ar.json";

const savedLang = localStorage.getItem("lang") || "fr";

i18n
  .use(initReactI18next)
  .init({
    lng: savedLang,
    fallbackLng: "fr",
    interpolation: {
      escapeValue: false,
    },
    resources: {
      fr: { translation: fr },
      en: { translation: en },
      ar: { translation: ar },
    },
  });

export default i18n;
