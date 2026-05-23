// ===============================
// IMPORTACIONES
// ===============================

import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react"


// ===============================
// CONTEXT
// ===============================

const CartContext =
  createContext()


// ===============================
// PROVIDER
// ===============================

export function CartProvider({
  children
}) {

  // ===============================
  // LOCAL STORAGE
  // ===============================

  const [cartItems, setCartItems] =
    useState(() => {

      const storedCart =
        localStorage.getItem("cart")

      return storedCart
        ? JSON.parse(storedCart)
        : []

    })


  // ===============================
  // GUARDAR
  // ===============================

  useEffect(() => {

    localStorage.setItem(
      "cart",
      JSON.stringify(cartItems)
    )

  }, [cartItems])


  // ===============================
  // AGREGAR
  // ===============================

  const addToCart = (product) => {

    setCartItems((prev) => [

      ...prev,

      product,

    ])

  }


  // ===============================
  // ELIMINAR
  // ===============================

  const removeFromCart = (index) => {

    setCartItems(

      cartItems.filter(
        (_, i) => i !== index
      )

    )

  }


  // ===============================
  // LIMPIAR
  // ===============================

  const clearCart = () => {

    setCartItems([])

  }


  // ===============================
  // TOTAL
  // ===============================

  const total =
    cartItems.reduce(

      (acc, item) =>

        acc + (
          item.precio *
          item.quantity
        ),

      0

    )


  // ===============================
  // RETURN
  // ===============================

  return (

    <CartContext.Provider

      value={{

        cartItems,

        addToCart,

        removeFromCart,

        clearCart,

        total,

      }}

    >

      {children}

    </CartContext.Provider>

  )
}


// ===============================
// CUSTOM HOOK
// ===============================

export function useCart() {

  return useContext(
    CartContext
  )

}