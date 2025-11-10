import React from 'react'
import { createContext,useState } from 'react'

// eslint-disable-next-line react-refresh/only-export-components
export const CartContext = createContext();

export const CartProvider = ({children}) => {
    const[cart, setCart] = useState("");

    const addCart = (newCart) => {
        setCart((prev) => [...prev, newCart]);
    };

    return(
        <CartContext.Provider value={{cart,addCart}}>
            {children}
            </CartContext.Provider>
    )

}

