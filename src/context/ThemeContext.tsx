import React, { createContext, useContext, useState, ReactNode } from 'react';
import { UITheme } from '../types/sdui.types';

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
    const activeTheme = theme || defaultTheme

    return (
        <ThemeContext.Provider value={activeTheme}>
            {children}
        </ThemeContext.Provider>
    );
};

export const useAppTheme = () => useContext(ThemeContext);