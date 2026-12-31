'use client';
import { createContext, useContext, useEffect, useSyncExternalStore } from "react"

type Theme = "light" | "dark";

type ThemeContextValue = {
    theme:Theme;
    toggleTheme:()=>void;
}
export const ThemeContext = createContext<ThemeContextValue | null>(null);

// A tiny storage around local storage
const STORAGE_KEY="theme";
const listeners = new Set<()=>void>();

function subscribe(listener:()=>void){
    listeners.add(listener);
    window.addEventListener("storage",listener);

    return () =>{
        listeners.delete(listener);
        window.removeEventListener("storage",listener);
    }
}

// The browser fires a storage event when localStorage is changed by another tab on the same site. 
// This line tells it to call listener when that happens.

// Say you have your app open in tabs A and B, and you switch to dark in tab A:
// --Tab B receives the storage event, so it re-reads the value and turns dark too.
// --Tab A doesn't receive the event, because it made the change itself.

function getSnapshot():Theme{
    return localStorage.getItem(STORAGE_KEY) === 'dark'?'dark':'light';
}

function getServerSnapshot(): Theme{
    return "light"; //the server has no localstorage
}

export function ThemeProvider({children}:{children:React.ReactNode}){
    const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

    useEffect(()=>{
        document.documentElement.classList.toggle("dark",theme === "dark")
    },[theme])

    // document.documentElement is the <html> element. The second argument of toggle forces it: true 
    // adds the dark class, false removes it. Your dark: Tailwind classes respond to it. It's in an effect 
    // because it changes something outside React.

    function toggleTheme(){
        localStorage.setItem(STORAGE_KEY, theme === "dark"?"light":"dark");
        listeners.forEach(listener=>listener());
    }

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme}}>
            {children}
        </ThemeContext.Provider>
    )
}

export function useTheme() {
    const context = useContext(ThemeContext);
    if(!context){
        throw new Error("useTheme must be used inside ThemeProvider");
    }
    return context;
}