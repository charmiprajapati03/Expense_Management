"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useSidebar } from "@/components/ui/sidebar";

export function useTheme() {
    const [theme, setThemeState] = React.useState<"theme-light" | "dark" | "system">("system")
   
    React.useEffect(() => {
      const isDarkMode = document.documentElement.classList.contains("dark")
      setThemeState(isDarkMode ? "dark" : "theme-light")
    }, [])
   
    React.useEffect(() => {
      const isDark =
        theme === "dark" ||
        (theme === "system" &&
          window.matchMedia("(prefers-color-scheme: dark)").matches)
      document.documentElement.classList[isDark ? "add" : "remove"]("dark")
    }, [theme])

    const setTheme = (theme: "theme-light" | "dark" | "system") => {
        setThemeState(theme);
        // In a real app, you'd also save this to localStorage
    }
   
    return { theme, setTheme };
}

export function ThemeToggle() {
  const { setTheme, theme } = useTheme();
  const { state } = useSidebar();

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "theme-light" : "dark");
  };

  return (
    <Button 
        variant="ghost" 
        size="icon" 
        onClick={toggleTheme}
        className="w-full justify-start gap-2 p-2 group-data-[collapsible=icon]:size-8 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:p-0"
    >
      <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
      <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
      <span className="group-data-[collapsible=icon]:hidden">Toggle theme</span>
    </Button>
  );
}
