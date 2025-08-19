import enTranslations from './en.json';
import idTranslations from './id.json';

export type Language = 'en' | 'id';

export interface Translations {
  [key: string]: any;
}

const translations: Record<Language, Translations> = {
  en: enTranslations,
  id: idTranslations
};

export const getTranslations = (language: Language): Translations => {
  return translations[language] || translations.en;
};

export const getNestedTranslation = (translations: Translations, key: string): string => {
  const result = key.split('.').reduce((obj, keyPart) => {
    return obj?.[keyPart];
  }, translations);
  
  return typeof result === 'string' ? result : key;
};

export { enTranslations, idTranslations };