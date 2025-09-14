"use client"

import React, { createContext, useContext, useReducer, useEffect } from "react"
import type { Product } from "@prisma/client"
import type { Cart, CartItem, CartAction, CartContextType, CartSummary } from "@/types/cart"
import { CART_CONSTANTS, MESSAGES } from "@/lib/constants"
import { toast } from "sonner"

// ====================================
// CART REDUCER
// ====================================

function cartReducer(state: Cart, action: CartAction): Cart {
  switch (action.type) {
    case "ADD_ITEM": {
      const { product, quantity = 1 } = action.payload
      
      // Check if adding would exceed limits
      if (state.items.length >= CART_CONSTANTS.maxItems) {
        throw new Error("Limite massimo di prodotti nel carrello raggiunto")
      }

      const existingItem = state.items.find(item => item.productId === product.id)
      let updatedItems: CartItem[]

      if (existingItem) {
        const newQuantity = existingItem.quantity + quantity
        if (newQuantity > CART_CONSTANTS.maxQuantityPerItem) {
          throw new Error(`Quantità massima per prodotto: ${CART_CONSTANTS.maxQuantityPerItem}`)
        }

        updatedItems = state.items.map(item =>
          item.productId === product.id
            ? { ...item, quantity: newQuantity }
            : item
        )
      } else {
        if (quantity > CART_CONSTANTS.maxQuantityPerItem) {
          throw new Error(`Quantità massima per prodotto: ${CART_CONSTANTS.maxQuantityPerItem}`)
        }

        const newItem: CartItem = {
          id: `cart-item-${product.id}-${Date.now()}`,
          productId: product.id,
          product,
          quantity,
          price: product.price,
          addedAt: new Date(),
        }
        updatedItems = [...state.items, newItem]
      }

      return calculateTotals({ ...state, items: updatedItems })
    }

    case "REMOVE_ITEM": {
      const updatedItems = state.items.filter(
        item => item.productId !== action.payload.productId
      )
      return calculateTotals({ ...state, items: updatedItems })
    }

    case "UPDATE_QUANTITY": {
      const { productId, quantity } = action.payload

      if (quantity <= 0) {
        return cartReducer(state, { type: "REMOVE_ITEM", payload: { productId } })
      }

      if (quantity > CART_CONSTANTS.maxQuantityPerItem) {
        throw new Error(`Quantità massima per prodotto: ${CART_CONSTANTS.maxQuantityPerItem}`)
      }

      const updatedItems = state.items.map(item =>
        item.productId === productId ? { ...item, quantity } : item
      )

      return calculateTotals({ ...state, items: updatedItems })
    }

    case "CLEAR_CART": {
      return {
        items: [],
        totalItems: 0,
        totalPrice: 0,
        updatedAt: new Date(),
      }
    }

    case "LOAD_CART": {
      return calculateTotals({
        items: action.payload,
        totalItems: 0,
        totalPrice: 0,
        updatedAt: new Date(),
      })
    }

    case "SET_LOADING": {
      return state // Loading state handled separately
    }

    default:
      return state
  }
}

// ====================================
// HELPER FUNCTIONS
// ====================================

function calculateTotals(cart: Omit<Cart, "totalItems" | "totalPrice" | "updatedAt">): Cart {
  const totalItems = cart.items.reduce((sum, item) => sum + item.quantity, 0)
  const totalPrice = cart.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  return {
    ...cart,
    totalItems,
    totalPrice,
    updatedAt: new Date(),
  }
}

// ====================================
// CART CONTEXT
// ====================================

const CartContext = createContext<CartContextType | undefined>(undefined)

// ====================================
// CART PROVIDER
// ====================================

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, dispatch] = useReducer(cartReducer, {
    items: [],
    totalItems: 0,
    totalPrice: 0,
    updatedAt: new Date(),
  })
  
  const [isLoading, setIsLoading] = React.useState(false)

  // Load cart from localStorage on mount
  useEffect(() => {
    const loadCart = async () => {
      setIsLoading(true)
      try {
        const savedCart = localStorage.getItem(CART_CONSTANTS.storageKey)
        if (savedCart) {
          const parsedData = JSON.parse(savedCart)
          
          // Convert date strings back to Date objects
          const cartItems: CartItem[] = parsedData.map((item: any) => ({
            ...item,
            addedAt: new Date(item.addedAt)
          }))
          
          dispatch({ type: "LOAD_CART", payload: cartItems })
        }
      } catch (error) {
        console.error("Error loading cart from localStorage:", error)
        toast.error("Errore nel caricamento del carrello")
      } finally {
        setIsLoading(false)
      }
    }
    
    loadCart()
  }, [])

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    if (cart.items.length === 0) return // Don't save empty cart on initial load
    
    try {
      localStorage.setItem(CART_CONSTANTS.storageKey, JSON.stringify(cart.items))
    } catch (error) {
      console.error("Error saving cart to localStorage:", error)
      toast.error("Errore nel salvataggio del carrello")
    }
  }, [cart.items])

  // Clean up expired items periodically
  useEffect(() => {
    const cleanupExpiredItems = () => {
      const now = new Date()
      const validItems = cart.items.filter(item => {
        const timeDiff = now.getTime() - item.addedAt.getTime()
        return timeDiff < CART_CONSTANTS.sessionTimeout
      })
      
      if (validItems.length !== cart.items.length) {
        dispatch({ type: "LOAD_CART", payload: validItems })
        toast.info("Alcuni prodotti sono stati rimossi dal carrello per scadenza")
      }
    }

    // Run cleanup every 30 minutes
    const interval = setInterval(cleanupExpiredItems, 30 * 60 * 1000)
    return () => clearInterval(interval)
  }, [cart.items])

  // ====================================
  // CART ACTIONS
  // ====================================

  const addItem = async (product: Product, quantity = 1) => {
    setIsLoading(true)
    try {
      dispatch({ type: "ADD_ITEM", payload: { product, quantity } })
      toast.success(MESSAGES.PRODUCT_ADDED_TO_CART, {
        description: `${product.name} - Quantità: ${quantity}`,
      })
    } catch (error) {
      console.error("Error adding item to cart:", error)
      toast.error(error instanceof Error ? error.message : "Errore nell'aggiunta al carrello")
    } finally {
      setIsLoading(false)
    }
  }

  const removeItem = async (productId: string) => {
    setIsLoading(true)
    try {
      const item = cart.items.find(item => item.productId === productId)
      dispatch({ type: "REMOVE_ITEM", payload: { productId } })
      
      if (item) {
        toast.success(MESSAGES.PRODUCT_REMOVED_FROM_CART, {
          description: item.product.name,
        })
      }
    } catch (error) {
      console.error("Error removing item from cart:", error)
      toast.error("Errore nella rimozione dal carrello")
    } finally {
      setIsLoading(false)
    }
  }

  const updateQuantity = async (productId: string, quantity: number) => {
    try {
      dispatch({ type: "UPDATE_QUANTITY", payload: { productId, quantity } })
    } catch (error) {
      console.error("Error updating quantity:", error)
      toast.error(error instanceof Error ? error.message : "Errore nell'aggiornamento della quantità")
    }
  }

  const clearCart = async () => {
    setIsLoading(true)
    try {
      dispatch({ type: "CLEAR_CART" })
      toast.success(MESSAGES.CART_CLEARED)
    } catch (error) {
      console.error("Error clearing cart:", error)
      toast.error("Errore nello svuotamento del carrello")
    } finally {
      setIsLoading(false)
    }
  }

  // ====================================
  // UTILITY FUNCTIONS
  // ====================================

  const getItemQuantity = (productId: string): number => {
    const item = cart.items.find(item => item.productId === productId)
    return item?.quantity ?? 0
  }

  const isInCart = (productId: string): boolean => {
    return cart.items.some(item => item.productId === productId)
  }

  const getCartSummary = (): CartSummary => {
    const subtotal = cart.totalPrice
    const tax = subtotal * 0.22 // 22% IVA
    const shipping = subtotal > 50 ? 0 : 5.99 // Free shipping over €50
    const total = subtotal + tax + shipping

    return {
      itemCount: cart.totalItems,
      subtotal,
      tax,
      shipping,
      total,
    }
  }

  const value: CartContextType = {
    cart,
    isLoading,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    getItemQuantity,
    isInCart,
    getCartSummary,
  }

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  )
}

// ====================================
// CART HOOK
// ====================================

export function useCart(): CartContextType {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider")
  }
  return context
}
