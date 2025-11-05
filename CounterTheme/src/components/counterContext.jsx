import React, { createContext, useState } from "react";

export let CounterContext = createContext();

export function CounterProvider({children}){
    let [count, setCount] = useState(0);
    let [theme, setTheme] = useState('light');



    return(
        <CounterContext.Provider value={{count, setCount, theme, setTheme}}>
            {children}
        </CounterContext.Provider>
    )
}