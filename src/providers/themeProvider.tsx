import { useTheme } from '../hooks';
import React, { Dispatch, SetStateAction, useEffect, useState } from 'react';
import { get, save } from '../storage';

export interface ThemeContextInterface {
  theme: 'light' | 'dark';
  setTheme: Dispatch<SetStateAction<'light' | 'dark'>>;
}
export const ThemeContext = React.createContext<ThemeContextInterface | null>({
  theme: 'light',
  setTheme: () => {},
});

export const ThemeProvider = ({ children }) => {
  // default theme to the system
  const scheme = useTheme();
  const [theme, setTheme] = useState<any>(scheme ?? 'dark');

  // fetch locally cached theme
  useEffect(() => {
    const fetchTheme = async () => {
      const localTheme = await get('theme');

      return localTheme;
    };

    fetchTheme().then(localTheme => {
      setTheme(localTheme);
    });
  }, []);

  // set new theme to local storage
  useEffect(() => {
    save('theme', theme);
  }, [theme]);

  
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
