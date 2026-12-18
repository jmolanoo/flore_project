import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import HttpBackend from "i18next-http-backend";
import LanguageDetector from "i18next-browser-languagedetector";

const syncDocumentLang = (lng) => {
  if (typeof document !== "undefined" && lng) {
    document.documentElement.lang = lng.split("-")[0];
  }
};

i18n.on("languageChanged", syncDocumentLang);

i18n
  .use(HttpBackend)
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    supportedLngs: ["es", "en"],
    load: "languageOnly",
    fallbackLng: "es",
    defaultNS: "common",
    ns: ["common"],
    debug: false,
    interpolation: {
      escapeValue: false,
    },
    backend: {
      loadPath: "/locales/{{lng}}/{{ns}}.json",
    },
    react: {
      useSuspense: false,
    },
  })
  .then(() => syncDocumentLang(i18n.resolvedLanguage || i18n.language));

export default i18n;
