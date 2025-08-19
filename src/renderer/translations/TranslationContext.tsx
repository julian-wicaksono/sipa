import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Language, getTranslations, getNestedTranslation, Translations } from './utils';

interface TranslationContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: string) => string;
  translations: Translations;
}

const TranslationContext = createContext<TranslationContextType | undefined>(undefined);

interface TranslationProviderProps {
  children: ReactNode;
  defaultLanguage?: Language;
}

export const TranslationProvider: React.FC<TranslationProviderProps> = ({ 
  children, 
  defaultLanguage = 'id' // Default to Indonesian
}) => {
  const [language, setLanguage] = useState<Language>(defaultLanguage);
  const translations = getTranslations(language);

  const t = (key: string): string => {
    return getNestedTranslation(translations, key);
  };

  const value: TranslationContextType = {
    language,
    setLanguage,
    t,
    translations
  };

  return (
    <TranslationContext.Provider value={value}>
      {children}
    </TranslationContext.Provider>
  );
};

export const useTranslation = (): TranslationContextType => {
  const context = useContext(TranslationContext);
  if (context === undefined) {
    throw new Error('useTranslation must be used within a TranslationProvider');
  }
  return context;
};