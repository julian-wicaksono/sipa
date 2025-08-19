# Translation System

This directory contains the internationalization (i18n) system for the SIPA application, supporting both Indonesian (Bahasa Indonesia) and English languages.

## Files Structure

```
translations/
├── en.json              # English translations
├── id.json              # Indonesian translations  
├── utils.ts             # Core translation utilities
├── TranslationContext.tsx # React context and hook
├── LanguageSwitcher.tsx # Language switcher component
├── json.d.ts            # TypeScript declarations for JSON imports
└── index.ts             # Main exports
```

## Usage

### 1. Wrap your app with TranslationProvider

```tsx
import { TranslationProvider } from './translations';

function App() {
  return (
    <TranslationProvider defaultLanguage="id">
      <YourAppComponents />
    </TranslationProvider>
  );
}
```

### 2. Use translations in components

```tsx
import { useTranslation } from './translations';

function MyComponent() {
  const { t, language, setLanguage } = useTranslation();
  
  return (
    <div>
      <h1>{t('patient.addNew')}</h1>
      <p>{t('patient.information')}</p>
      <button>{t('actions.save')}</button>
    </div>
  );
}
```

### 3. Add language switcher

```tsx
import { LanguageSwitcher } from './translations';

function Header() {
  return (
    <div>
      <LanguageSwitcher className="ml-4" />
    </div>
  );
}
```

## Translation Keys

Use dot notation to access nested translations:

- `t('app.title')` → "SIPA"
- `t('auth.welcome')` → "Welcome to SIPA" / "Selamat Datang di SIPA"
- `t('patient.addNew')` → "Add New Patient" / "Tambah Pasien Baru"
- `t('actions.save')` → "Save" / "Simpan"

## Default Language

The system defaults to Indonesian (`id`) but can be configured when setting up the provider:

```tsx
<TranslationProvider defaultLanguage="en"> // Defaults to English
```

## Adding New Translations

1. Add the key-value pair to both `en.json` and `id.json`
2. Use the new key in your component with `t('your.new.key')`
3. The system will fall back to English if a translation is missing