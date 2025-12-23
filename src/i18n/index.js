import i18n from "i18next";
import {initReactI18next} from "react-i18next";

// Import translation files
import en from "./locales/en.json";
import fr from "./locales/fr.json";
import id from "./locales/id.json";

// Available languages
export const LANGUAGES = [
 {code: "en", label: "English", nativeLabel: "English"},
 {code: "id", label: "Indonesian", nativeLabel: "Indonesian"},
 {code: "fr", label: "French", nativeLabel: "French"},
];

// Get saved language from localStorage or default to English
const savedLanguage = localStorage.getItem("language") || "en";

i18n.use(initReactI18next).init({
 resources: {
  en: {translation: en},
  fr: {translation: fr},
  id: {translation: id},
 },
 lng: savedLanguage, // Default language
 fallbackLng: "en", // Fallback language
 interpolation: {
  escapeValue: false, // React already escapes values
 },
});

// Function to change language and persist to localStorage
export const changeLanguage = (languageCode) => {
 i18n.changeLanguage(languageCode);
 localStorage.setItem("language", languageCode);
};

export default i18n;
