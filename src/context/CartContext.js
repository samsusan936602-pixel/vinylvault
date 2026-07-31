'use client';
import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import API from '@/lib/api';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    const cart = await API.getCart();
    setItems(cart);
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  const add = useCallback(async (productId, qty = 1, variant = null) => {
    await API.addToCart(productId, qty, variant);
    await load();
  }, [load]);

  const update = useCallback(async (itemId, qty) => {
    if (qty < 1) return;
    await API.updateCart(itemId, qty);
    await load();
  }, [load]);

  const remove = useCallback(async (itemId) => {
    await API.removeFromCart(itemId);
    await load();
  }, [load]);

  const clear = useCallback(async () => {
    await API.clearCart();
    setItems([]);
  }, []);

  const count = items.reduce((s, i) => s + i.qty, 0);
  const subtotal = items.reduce((s, i) => {
    // price fetched from products.json on client side via page
    return s;
  }, 0);

  return (
    <CartContext.Provider value={{ items, loading, add, update, remove, clear, count, reload: load }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}