"use client";

import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

interface Props {
  /** Classname for styling ThemeSwitcher container div */
  className?: string;
}

const iconClassName: string = "w-5 h-5 m-auto";

const ThemeSwitcher = ({ className }: Props) => {
  const { resolvedTheme, setTheme } = useTheme();

  const toggleTheme = () => {
    setTheme(resolvedTheme === "light" ? "dark" : "light");
  };

  return (
    <div className={className}>
      <button onClick={toggleTheme} className="cursor-pointer w-8 h-8 rounded-sm bg-background border border-foreground p-0.5">
        {resolvedTheme === "light" ? <Sun className={iconClassName} /> : <Moon className={iconClassName} />}
        <span className="sr-only">Toggle theme</span>
      </button>
    </div>
  );
};


export default ThemeSwitcher;