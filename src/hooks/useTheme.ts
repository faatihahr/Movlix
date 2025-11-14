import { useState, useEffect } from 'react';

type Theme = 'light' | 'dark';

export const useThemeProvider = () => {
  const [theme, setTheme] = useState<Theme>(() => {
    // Check for saved theme preference or default to dark (Netflix-style)
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('movie-cinema-theme') as Theme;
      if (savedTheme) return savedTheme;

      // Check system preference
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return 'dark';
  });

  useEffect(() => {
    // Apply theme to document
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }

    // Save to localStorage
    localStorage.setItem('movie-cinema-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return { theme, toggleTheme };
};
