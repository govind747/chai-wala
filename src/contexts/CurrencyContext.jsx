import React, { createContext, useContext, useState } from "react";

const CurrencyContext = createContext(null);
const RATE_USD_PER_INR = 0.012; // fallback display only; backend has real prices

export const CurrencyProvider = ({ children }) => {
  const [currency, setCurrency] = useState(localStorage.getItem("cw_currency") || "INR");
  const change = (c) => { setCurrency(c); localStorage.setItem("cw_currency", c); };

  const format = (product, quantity = 1) => {
    if (!product) return "";
    const dp = product.discount_pct || 0;
    if (currency === "USD") {
      const eff = (product.price_usd * (1 - dp / 100)) * quantity;
      return `$${eff.toFixed(2)}`;
    }
    const eff = (product.price_inr * (1 - dp / 100)) * quantity;
    return `₹${eff.toFixed(0)}`;
  };

  const formatRaw = (inr, usd) => currency === "USD" ? `$${(usd ?? 0).toFixed(2)}` : `₹${(inr ?? 0).toFixed(0)}`;

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency: change, format, formatRaw }}>
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = () => useContext(CurrencyContext);
