import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      nav: { home: "Home", network: "My Network", jobs: "Jobs", messaging: "Messaging", notifications: "Notifications", ai: "AI Assistant" }
    }
  },
  ru: {
    translation: {
      nav: { home: "Главная", network: "Моя сеть", jobs: "Вакансии", messaging: "Сообщения", notifications: "Уведомления", ai: "AI Ассистент" }
    }
  },
  tj: {
    translation: {
      nav: { home: "Асосӣ", network: "Шабакаи ман", jobs: "Корҳо", messaging: "Паёмҳо", notifications: "Огоҳиҳо", ai: "AI Ёрдамчӣ" }
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    interpolation: { escapeValue: false }
  });

export default i18n;
