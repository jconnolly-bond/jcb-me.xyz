"use client";

import { ThemeProvider, ThemeProviderProps } from "next-themes";

const Theme = ({ children, ...props }: ThemeProviderProps) => (
  <ThemeProvider {...props}>{children}</ThemeProvider>
);

export default Theme;