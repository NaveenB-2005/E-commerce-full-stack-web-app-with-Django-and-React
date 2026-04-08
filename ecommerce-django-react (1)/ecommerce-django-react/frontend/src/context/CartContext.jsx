import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { getCart, addToCart, updateCartItem, removeCartItem, clearCart } from '../api';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const { user } = useAuth();
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchCart = useCallback(async () => {
    if (!user) { setCart(null); return; }
    setLoading(true);
    try {
      const { data } = await getCart();
      setCart(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => { fetchCart(); }, [fetchCart]);

  const add = async (productId, quantity = 1) => {
    const { data } = await addToCart(productId, quantity);
    setCart(data);
  };

  const update = async (itemId, quantity) => {
    const { data } = await updateCartItem(itemId, quantity);
    setCart(data);
  };

  const remove = async (itemId) => {
    const { data } = await removeCartItem(itemId);
    setCart(data);
  };

  const clear = async () => {
    await clearCart();
    setCart((prev) => ({ ...prev, items: [], total: '0.00', item_count: 0 }));
  };

  return (
    <CartContext.Provider value={{ cart, loading, fetchCart, add, update, remove, clear }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
