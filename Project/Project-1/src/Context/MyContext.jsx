import { useState } from "react";
import { createContext } from "react";

export let MyStore = createContext()

export let ContextProvider =({children})=>{

      let [productData,setProductData] = useState([])
      let [isCartOpen,setIsCartOpen] = useState(true)
      let [cartItem,setCartItem] = useState([])

      return <MyStore.Provider value={{productData,setProductData,isCartOpen,setIsCartOpen,cartItem,setCartItem}}>{children}</MyStore.Provider>

}