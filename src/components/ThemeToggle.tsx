'use client';
import { useTheme } from "@/context/ThemeProvider";

export function ThemeToggle(){
    const { theme, toggleTheme } = useTheme();

    return(
        <button onClick={toggleTheme} className="rounded border px-3 py-2">
            Switch to {theme === "dark"? "light":"dark"} theme
        </button>
    )
}