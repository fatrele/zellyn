import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { api, saveAuth, clearAuth, getSavedUser } from '../api';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [user, setUser] = useState(getSavedUser());
  const [cart, setCart] = useState([]);
  const [cartTotal, setCartTotal] = useState(0);
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(false);

  // Load cart & wishlist when user logs in
  const loadCart = useCallback(async () => {
    if (!user) { setCart([]); setCartTotal(0); return; }
    try {
      const data = await api.getCart();
      setCart(data.items);
      setCartTotal(data.total);
    } catch { /* ignore */ }
  }, [user]);

  const loadWishlist = useCallback(async () => {
    if (!user) { setWishlist([]); return; }
    try {
      const data = await api.getWishlist();
      setWishlist(data.map(w => w.product_id));
    } catch { /* ignore */ }
  }, [user]);

  useEffect(() => { loadCart(); loadWishlist(); }, [loadCart, loadWishlist]);

  const login = async (email, password) => {
    const data = await api.login(email, password);
    saveAuth(data.token, data.user);
    setUser(data.user);
    return data.user;
  };

  const register = async (formData) => {
    const data = await api.register(formData);
    saveAuth(data.token, data.user);
    setUser(data.user);
    return data.user;
  };

  const logout = () => {
    clearAuth();
    setUser(null);
    setCart([]);
    setWishlist([]);
  };

  const addToCart = async (productId, qty = 1) => {
    await api.addToCart(productId, qty);
    await loadCart();
  };

  const updateCartQty = async (cartItemId, qty) => {
    if (qty <= 0) {
      await api.removeCartItem(cartItemId);
    } else {
      await api.updateCartItem(cartItemId, qty);
    }
    await loadCart();
  };

  const removeFromCart = async (cartItemId) => {
    await api.removeCartItem(cartItemId);
    await loadCart();
  };

  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);

  const toggleWishlist = async (productId) => {
    const data = await api.toggleWishlist(productId);
    if (data.added) {
      setWishlist(prev => [...prev, productId]);
    } else {
      setWishlist(prev => prev.filter(id => id !== productId));
    }
  };

  const isInWishlist = (productId) => wishlist.includes(productId);

  return (
    <AppContext.Provider value={{
      user, login, register, logout, loading, setLoading,
      cart, addToCart, updateCartQty, removeFromCart, cartTotal, cartCount, loadCart,
      wishlist, toggleWishlist, isInWishlist, loadWishlist
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
