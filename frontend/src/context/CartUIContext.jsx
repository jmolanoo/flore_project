import { createContext, useCallback, useContext, useMemo, useState } from "react";

const CartUIContext = createContext(null);

export const useCartUI = () => {
  const context = useContext(CartUIContext);
  if (!context) throw new Error("useCartUI must be used within a CartUIProvider");
  return context;
};

export const CartUIProvider = ({ children }) => {
  const [isCartOpen, setIsCartOpen] = useState(false);

  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);
  const toggleCart = useCallback(() => setIsCartOpen((prev) => !prev), []);

  const value = useMemo(
    () => ({ isCartOpen, openCart, closeCart, toggleCart }),
    [isCartOpen, openCart, closeCart, toggleCart]
  );

  return <CartUIContext.Provider value={value}>{children}</CartUIContext.Provider>;
};
