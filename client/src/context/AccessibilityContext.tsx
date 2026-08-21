import React, { createContext, useContext, useState, useEffect } from 'react';
import { AccessibilitySettings } from '../types';

interface AccessibilityContextType {
  settings: AccessibilitySettings;
  setHighContrast: (val: boolean) => void;
  setFontScale: (scale: number) => void;
  setReducedMotion: (val: boolean) => void;
  setScreenReaderDescriptions: (val: boolean) => void;
  resetAccessibility: () => void;
}

const defaultSettings: AccessibilitySettings = {
  highContrast: false,
  fontScale: 1,
  reducedMotion: false,
  screenReaderDescriptions: true,
};

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined);

export const AccessibilityProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<AccessibilitySettings>(() => {
    const saved = localStorage.getItem('arthawise_a11y');
    return saved ? JSON.parse(saved) : defaultSettings;
  });

  useEffect(() => {
    localStorage.setItem('arthawise_a11y', JSON.stringify(settings));

    // Apply high contrast class to HTML root
    if (settings.highContrast) {
      document.documentElement.classList.add('high-contrast');
    } else {
      document.documentElement.classList.remove('high-contrast');
    }

    // Apply reduced motion class
    if (settings.reducedMotion) {
      document.documentElement.classList.add('reduced-motion');
    } else {
      document.documentElement.classList.remove('reduced-motion');
    }

    // Apply font scale CSS variable
    document.documentElement.style.setProperty('--font-scale', `${settings.fontScale}`);
  }, [settings]);

  const setHighContrast = (val: boolean) => setSettings((s) => ({ ...s, highContrast: val }));
  const setFontScale = (scale: number) => setSettings((s) => ({ ...s, fontScale: scale }));
  const setReducedMotion = (val: boolean) => setSettings((s) => ({ ...s, reducedMotion: val }));
  const setScreenReaderDescriptions = (val: boolean) =>
    setSettings((s) => ({ ...s, screenReaderDescriptions: val }));

  const resetAccessibility = () => setSettings(defaultSettings);

  return (
    <AccessibilityContext.Provider
      value={{
        settings,
        setHighContrast,
        setFontScale,
        setReducedMotion,
        setScreenReaderDescriptions,
        resetAccessibility,
      }}
    >
      {children}
    </AccessibilityContext.Provider>
  );
};

export const useAccessibility = (): AccessibilityContextType => {
  const context = useContext(AccessibilityContext);
  if (!context) {
    throw new Error('useAccessibility must be used within AccessibilityProvider');
  }
  return context;
};
