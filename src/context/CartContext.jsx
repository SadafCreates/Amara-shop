import React, { createContext, useContext, useEffect, useMemo, useReducer, useState } from 'react'

const CartContext = createContext(null)
const STORAGE_KEY = 'amara_cart_v1'

function loadInitial() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function reducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const { product, size, qty } = action.payload
      const lineId = `${product.id}__${size}`
      const existing = state.find((l) => l.lineId === lineId)
      if (existing) {
        return state.map((l) => (l.lineId === lineId ? { ...l, qty: l.qty + qty } : l))
      }
      return [
        ...state,
        {
          lineId,
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          size,
          qty,
        },
      ]
    }
    case 'REMOVE':
      return state.filter((l) => l.lineId !== action.payload.lineId)
    case 'SET_QTY':
      return state
        .map((l) => (l.lineId === action.payload.lineId ? { ...l, qty: action.payload.qty } : l))
        .filter((l) => l.qty > 0)
    case 'CLEAR':
      return []
    default:
      return state
  }
}

export function CartProvider({ children }) {
  const [lines, dispatch] = useReducer(reducer, undefined, loadInitial)
  const [isOpen, setIsOpen] = useState(false)
  const [toast, setToast] = useState(null)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lines))
  }, [lines])

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 2600)
    return () => clearTimeout(t)
  }, [toast])

  const addToCart = (product, { size = product.sizes?.[0] ?? 'One Size', qty = 1, openDrawer = true } = {}) => {
    dispatch({ type: 'ADD', payload: { product, size, qty } })
    setToast(`${product.name} added to bag`)
    if (openDrawer) setIsOpen(true)
  }

  const removeLine = (lineId) => dispatch({ type: 'REMOVE', payload: { lineId } })
  const setQty = (lineId, qty) => dispatch({ type: 'SET_QTY', payload: { lineId, qty } })
  const clearCart = () => dispatch({ type: 'CLEAR' })

  const count = useMemo(() => lines.reduce((sum, l) => sum + l.qty, 0), [lines])
  const subtotal = useMemo(() => lines.reduce((sum, l) => sum + l.qty * l.price, 0), [lines])

  const value = {
    lines,
    addToCart,
    removeLine,
    setQty,
    clearCart,
    count,
    subtotal,
    isOpen,
    setIsOpen,
    toast,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
