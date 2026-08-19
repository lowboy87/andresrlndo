import React, { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext();

export const ACCENT_THEMES = [
  { id: 'blue', name: 'Electric Sapphire', color: '#2563eb', label: 'Biru Tech (Rekomendasi)' },
  { id: 'amber', name: 'Solar Gold', color: '#f59e0b', label: 'Emas / Amber' },
  { id: 'rose', name: 'Crimson Rose', color: '#f43f5e', label: 'Merah Ruby / Rose' },
  { id: 'purple', name: 'Royal Violet', color: '#7c3aed', label: 'Ungu / Violet' },
  { id: 'emerald', name: 'Cyber Emerald', color: '#10b981', label: 'Hijau Zamrud' },
  { id: 'monochrome', name: 'Titanium Silver', color: '#64748b', label: 'Minimalis Abu / Perak' }
];

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      if (saved) return saved;
    }
    return 'dark';
  });

  const [accent, setAccent] = useState(() => {
    if (typeof window !== 'undefined') {
      const savedAccent = localStorage.getItem('accent_color');
      if (savedAccent) return savedAccent;
    }
    return 'blue'; // Default to Electric Sapphire Blue
  });

  useEffect(() => {
    const root = document.documentElement;
    
    // Toggle dark/light class
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);

    // Set accent theme class
    ACCENT_THEMES.forEach(t => root.classList.remove(`theme-${t.id}`));
    root.classList.add(`theme-${accent}`);
    localStorage.setItem('accent_color', accent);
  }, [theme, accent]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  const changeAccent = (newAccent) => {
    setAccent(newAccent);
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        toggleTheme,
        isDark: theme === 'dark',
        accent,
        changeAccent,
        themes: ACCENT_THEMES
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
