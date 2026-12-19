'use client';
import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, XCircle } from 'lucide-react';
import { api, tokenStore } from '@/lib/api';

const Ctx = createContext(null);
export const useApp = () => useContext(Ctx);

export function Providers({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);
  const [toasts, setToasts] = useState([]);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    try { setCart(JSON.parse(localStorage.getItem('sa_cart') || '[]')); } catch {}
    if (!tokenStore.get()) { setReady(true); return; }
    api('/auth/me').then((j) => setUser(j.data)).catch(() => tokenStore.clear()).finally(() => setReady(true));
  }, []);
  useEffect(() => { localStorage.setItem('sa_cart', JSON.stringify(cart)); }, [cart]);

  const toast = useCallback((message, type = 'success') => {
    const id = Math.random();
    setToasts((t) => [...t, { id, message, type }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 4000);
  }, []);

  const login = async (email, password) => {
    const j = await api('/auth/login', { method: 'POST', body: { email, password } });
    tokenStore.set(j.data.token); setUser(j.data.user); return j.data.user;
  };
  const logout = async () => { try { await api('/auth/logout', { method: 'POST' }); } catch {} tokenStore.clear(); setUser(null); setCart([]); };

  const addToCart = (p, qty) => {
    setCart((c) => {
      const ex = c.find((i) => i.id === p.id);
      return ex ? c.map((i) => (i.id === p.id ? { ...i, qty: i.qty + qty } : i)) : [...c, { id: p.id, sku: p.sku, name: p.name, image_url: p.image_url, moq: p.moq, qty }];
    });
    toast(`${p.sku} added to cart`);
  };
  const setQty = (id, qty) => setCart((c) => c.map((i) => (i.id === id ? { ...i, qty: Math.max(1, qty) } : i)));
  const removeItem = (id) => setCart((c) => c.filter((i) => i.id !== id));

  return (
    <Ctx.Provider value={{ user, ready, login, logout, toast, cart, addToCart, setQty, removeItem, clearCart: () => setCart([]) }}>
      {children}
      <div className="pointer-events-none fixed bottom-4 right-4 z-[100] flex flex-col gap-2" aria-live="polite">
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div key={t.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              className="pointer-events-auto flex items-center gap-2 rounded-lg bg-navy px-4 py-3 text-sm text-white shadow-card">
              {t.type === 'error' ? <XCircle className="h-4 w-4 text-red-400" /> : <CheckCircle2 className="h-4 w-4 text-green-400" />}
              {t.message}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </Ctx.Provider>
  );
}
