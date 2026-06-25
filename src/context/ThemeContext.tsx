import React, { createContext, useContext, useState, ReactNode } from 'react';
import { UITheme } from '../types/sdui.types';

// Default fallback theme values
const defaultTheme: UITheme = {
    primary: '#FF9933',
    background: '#FFFFFF',
    text: '#333333',
};

const ThemeContext = createContext<UITheme>(defaultTheme);

interface ThemeProviderProps {
    children: ReactNode;
    theme?: UITheme;
}

export const ThemeProvider = ({ children, theme }: ThemeProviderProps) => {
    // Use the injected theme from server, falling back to default theme if unavailable
    const activeTheme = theme || defaultTheme

    return (
        <ThemeContext.Provider value={activeTheme}>
            {children}
        </ThemeContext.Provider>
    );
};

// Custom Hook to easily retrieve colors inside custom widgets
export const useAppTheme = () => useContext(ThemeContext);