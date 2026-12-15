import { createContext, useContext, useEffect, useMemo, useState } from 'react';
const QuoteContext = createContext(null);
const STORAGE_KEY = 'himalayan-parts-quote-cart';

export function QuoteProvider({ children }) {
  const [items, setItems] = useState([]);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    try { const saved = localStorage.getItem(STORAGE_KEY); if (saved) setItems(JSON.parse(saved)); }
    catch { localStorage.removeItem(STORAGE_KEY); }
    setLoaded(true);
  }, []);
  useEffect(() => { if (loaded) localStorage.setItem(STORAGE_KEY, JSON.stringify(items)); }, [items, loaded]);
  const value = useMemo(() => ({
    items,
    add(product) { setItems((current) => { const existing = current.find((item) => item.id === product.id); return existing ? current.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item) : [...current, { id: product.id, name: product.name, brand: product.brand, equipment: product.equipmentName, category: product.category, path: `/equipment/${product.equipmentSlug}/${product.brandSlug}/${product.categorySlug}/${product.slug}`, quantity: 1 }]; }); },
    remove(id) { setItems((current) => current.filter((item) => item.id !== id)); },
    setQuantity(id, quantity) { setItems((current) => current.map((item) => item.id === id ? { ...item, quantity: Math.max(1, Math.min(999, Number(quantity) || 1)) } : item)); },
    clear() { setItems([]); }
  }), [items]);
  return <QuoteContext.Provider value={value}>{children}</QuoteContext.Provider>;
}
export const useQuote = () => { const value = useContext(QuoteContext); if (!value) throw new Error('useQuote must be used within QuoteProvider'); return value; };
