import { createContext, useContext, useState } from 'react';

const CartContext = createContext();
export const useCart = () => useContext(CartContext);

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  const addToCart = (product) =>
    setCart((items) =>
      items.find((i) => i.id === product.id)
        ? items.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i))
        : [...items, { ...product, qty: 1 }]
    );

  const changeQty = (id, step) =>
    setCart((items) =>
      items.map((i) => (i.id === id ? { ...i, qty: i.qty + step } : i)).filter((i) => i.qty > 0)
    );

  const clearCart = () => setCart([]);
  const count = cart.reduce((sum, { qty }) => sum + qty, 0);
  const total = cart.reduce((sum, { price, qty }) => sum + price * qty, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, changeQty, clearCart, count, total }}>
      {children}
    </CartContext.Provider>
  );
}
