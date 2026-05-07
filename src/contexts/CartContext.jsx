import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { api } from "../lib/api";
import { useAuth } from "./AuthContext";
import { toast } from "sonner";

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const [items, setItems] = useState([]);

  const refresh = useCallback(async () => {
    if (!user) { setItems([]); return; }
    try {
      const r = await api.get("/cart");
      setItems(r.data.items || []);
    } catch { setItems([]); }
  }, [user]);

  useEffect(() => { refresh(); }, [refresh]);

  const add = async (product_id, quantity = 1) => {
    if (!user) { toast.error("Please sign in to add to cart"); return; }
    await api.post("/cart/add", { product_id, quantity });
    toast.success("Added to cart");
    refresh();
  };

  const update = async (product_id, quantity) => {
    await api.post("/cart/update", { product_id, quantity });
    refresh();
  };

  const clear = async () => { await api.delete("/cart/clear"); refresh(); };

  const count = items.reduce((s, it) => s + it.quantity, 0);

  return (
    <CartContext.Provider value={{ items, add, update, clear, refresh, count }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
