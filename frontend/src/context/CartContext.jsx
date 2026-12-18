import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

const CART_STORAGE_KEY = "flore_cart_v1";
const CartContext = createContext(null);

const getItemKey = (item) => item.dishId || item.id || item.title;

const readStoredCart = () => {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within a CartProvider");
  return context;
};

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(readStoredCart);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

  const addToCart = useCallback((item, quantity = 1) => {
    const safeQuantity = Math.max(1, Math.floor(Number(quantity) || 1));
    const targetKey = getItemKey(item);

    setCartItems((prev) => {
      const existing = prev.find((i) => getItemKey(i) === targetKey);
      if (existing) {
        return prev.map((i) =>
          getItemKey(i) === targetKey
            ? {
                ...i,
                image: i.image || item.image || "",
                quantity: i.quantity + safeQuantity,
              }
            : i
        );
      }
      return [
        ...prev,
        {
          ...item,
          dishId: targetKey,
          image: item.image || "",
          quantity: safeQuantity,
        },
      ];
    });
  }, []);

  const updateQuantity = useCallback((itemKey, delta) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          getItemKey(item) === itemKey
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeFromCart = useCallback((itemKey) => {
    setCartItems((prev) => prev.filter((item) => getItemKey(item) !== itemKey));
  }, []);

  const clearCart = useCallback(() => setCartItems([]), []);

  const totalItems = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const totalPrice = useMemo(
    () => cartItems.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0),
    [cartItems]
  );

  const value = useMemo(
    () => ({
      cartItems,
      totalItems,
      totalPrice,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
    }),
    [cartItems, totalItems, totalPrice, addToCart, updateQuantity, removeFromCart, clearCart]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
