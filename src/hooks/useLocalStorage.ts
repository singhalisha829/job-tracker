"use client";

import { useEffect, useState } from "react";

export default function useLocalStorage<T>(key:string, initialValue: T){
    const [initial] = useState(initialValue);
    // What happens if initialValue is used directly instead of storing it in state?
    // It depends on what you pass in. The load effect lists it as a dependency, 
    // so it would become [key, initialValue], and React compares dependencies by reference.
    // It works for strings, numbers, booleans, etc but an inline object or array, such as [] or { company: "" }
    // causes endless rendering.
    const [value, setValue] = useState(initial);
    const [loadedKey, setLoadedKey] = useState<string | null>(null);
    const isLoaded = loadedKey === key;
    // isLoaded stops the default value from overwriting the saved one.

    useEffect(()=>{
        let next = initial;
        try{
            const saved = localStorage.getItem(key);
            if(saved != null) next = JSON.parse(saved) as T;
        }catch{

        }
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setValue(next);
        setLoadedKey(key);

    },[key, initial])

    useEffect(()=>{
        if(!isLoaded) return;
        localStorage.setItem(key,JSON.stringify(value))
    },[key,value,isLoaded])

    return [value, setValue, isLoaded] as const;
}