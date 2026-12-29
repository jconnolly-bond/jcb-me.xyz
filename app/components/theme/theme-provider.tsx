"use client";

import { ThemeProvider, ThemeProviderProps } from "next-themes";

/** Valid Theme options to be used with next-themes */
export const ThemeOptions = {
  Light: "light",
  Dark: "dark",
} as const satisfies Record<string, string>;

/** Theme type for next-themes based on valid theme options */
export type Theme = (typeof ThemeOptions)[keyof typeof ThemeOptions] | undefined;

const ThemeWrapper = ({ children, ...props }: ThemeProviderProps) => (
  <ThemeProvider {...props}>{children}</ThemeProvider>
);

export default ThemeWrapper;