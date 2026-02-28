"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Moon, Sun, Monitor, Palette } from "lucide-react";

export function ThemeSwitcher() {
    const [mounted, setMounted] = useState(false);
    const { theme, setTheme, resolvedTheme } = useTheme();

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return <div className="w-10 h-10 border border-border rounded-full bg-secondary/20 animate-pulse" />;
    }

    const cycleTheme = () => {
        const themes = ["light", "dark", "cyberpunk", "ocean", "rose"];
        const currentIndex = themes.indexOf(theme || "light");
        const nextIndex = (currentIndex + 1) % themes.length;
        setTheme(themes[nextIndex]);
    };

    const getIcon = () => {
        if (theme === "system") return <Monitor className="w-5 h-5 text-secondary-foreground" />;
        if (theme === "cyberpunk" || theme === "ocean" || theme === "rose") return <Palette className="w-5 h-5 text-primary" />;
        if (resolvedTheme === "light") return <Sun className="w-5 h-5 text-amber-500" />;
        return <Moon className="w-5 h-5 text-indigo-400" />;
    };

    return (
        <button
            onClick={cycleTheme}
            className="flex items-center justify-center w-10 h-10 border border-border rounded-full hover:bg-secondary/50 hover:scale-105 active:scale-95 transition-all text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/50"
            title={`Current theme: ${theme}`}
            aria-label="Toggle theme"
        >
            {getIcon()}
        </button>
    );
}
