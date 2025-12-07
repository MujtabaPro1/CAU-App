import { useContext } from 'react';
import { dark, light } from '../theme/color';

import { ThemeContext } from '../providers/themeProvider';

export const useTheme = () => {
  const { theme, setTheme } = useContext(ThemeContext)!;

  if (theme === 'light') {
    return {
      currentTheme: 'light',
      theme: light,
      setTheme,
    };
  }

  return {
    currentTheme: 'dark',
    theme: dark,
    setTheme,
  };
};
