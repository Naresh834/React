import { createContext, useState } from "react";

export let MyClick  = createContext()

export let ContextProvider = ({children})=>{

    let[count,setCount]  = useState(0)

    return (
        <MyClick.Provider value={{count,setCount}}>
            {children}
        </MyClick.Provider>
    )

}