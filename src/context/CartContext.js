// src/context/CartContext.js
import React, { createContext, useContext, useReducer, useEffect } from "react";

const CartContext = createContext(null);

const cartReducer = (state, action) => {
  switch (action.type) {
    case "ADD_ITEM": {
      const exists = state.items.find(
        (i) => i.id === action.item.id && i.color === action.item.color && i.lensType === action.item.lensType
      );
      if (exists) {
        return {
          ...state,
          items: state.items.map((i) =>
            i.id === action.item.id && i.color === action.item.color && i.lensType === action.item.lensType
              ? { ...i, qty: i.qty + 1 }
              : i
          ),
        };
      }
      return { ...state, items: [...state.items, { ...action.item, qty: 1 }] };
    }
    case "REMOVE_ITEM":
      return { ...state, items: state.items.filter((i) => i.cartKey !== action.cartKey) };
    case "UPDATE_QTY":
      return {
        ...state,
        items: state.items.map((i) =>
          i.cartKey === action.cartKey ? { ...i, qty: Math.max(1, action.qty) } : i
        ),
      };
    case "SET_PRESCRIPTION":
      return { ...state, prescription: action.prescription };
    case "CLEAR":
      return { items: [], prescription: null };
    default:
      return state;
  }
};

const initialState = {
  items: [],
  prescription: null,
};

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState, () => {
    try {
      const saved = localStorage.getItem("drishti_cart");
      return saved ? JSON.parse(saved) : initialState;
    } catch {
      return initialState;
    }
  });

  useEffect(() => {
    localStorage.setItem("drishti_cart", JSON.stringify(state));
  }, [state]);

  const addItem = (item) => {
    const cartKey = `${item.id}-${item.color}-${item.lensType}-${Date.now()}`;
    dispatch({ type: "ADD_ITEM", item: { ...item, cartKey } });
  };

  const removeItem = (cartKey) => dispatch({ type: "REMOVE_ITEM", cartKey });
  const updateQty = (cartKey, qty) => dispatch({ type: "UPDATE_QTY", cartKey, qty });
  const setPrescription = (prescription) => dispatch({ type: "SET_PRESCRIPTION", prescription });
  const clearCart = () => dispatch({ type: "CLEAR" });

  const totalItems = state.items.reduce((s, i) => s + i.qty, 0);
  const totalPrice = state.items.reduce((s, i) => s + i.totalPrice * i.qty, 0);

  return (
    <CartContext.Provider value={{ ...state, addItem, removeItem, updateQty, setPrescription, clearCart, totalItems, totalPrice }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
};
