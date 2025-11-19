import React, { createContext, useContext, useState } from 'react';

export type Language = 'en' | 'da';
export type Units = 'metric' | 'imperial';

type SettingsContextValue = {
  language: Language;
  units: Units;
  setLanguage: (l: Language) => void;
  setUnits: (u: Units) => void;
};

const SettingsContext = createContext<SettingsContextValue | undefined>(undefined);

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');
  const [units, setUnits] = useState<Units>('metric');

  return (
    <SettingsContext.Provider value={{ language, units, setLanguage, setUnits }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error('useSettings must be used within SettingsProvider');
  return ctx;
}
