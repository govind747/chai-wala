import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import { api } from "../lib/api";
import { useCart } from "../contexts/CartContext";
import { useCurrency } from "../contexts/CurrencyContext";
import { toast } from "sonner";

const CheckoutPage = () => {
  const { items, refresh } = useCart();
  const { currency } = useCurrency();
  const navigate = useNavigate();
  const [method, setMethod] = useState("razorpay");
  const [upiId, setUpiId] = useState("");
  const [loading, setLoading] = useState(false);
  const [addr, setAddr] = useState({ full_name: "", phone: "", line1: "", city: "", state: "", pincode: "", country: "India" });

  const subtotal = items.reduce((s, it) => {
    const dp = it.product.discount_pct || 0;
    const pr = currency === "USD" ? it.product.price_usd : it.product.price_inr;
    return s + pr * (1 - dp / 100) * it.quantity;
  }, 0);
  const delivery = items.reduce((s, it) => s + (currency === "USD" ? it.product.delivery_usd : it.product.delivery_inr) * it.quantity, 0);

  const submit = async (e) => {
    e.preventDefault();
    if (items.length === 0) return toast.error("Cart empty");
    setLoading(true);
    try {
      const r = await api.post("/checkout/create-order", { address: addr, payment_method: method, currency, upi_id: upiId });
      const order = r.data.order;
      await api.post("/checkout/verify-payment", {
        order_id: order.order_id,
        razorpay_payment_id: method === "razorpay" ? `pay_MOCK_${Date.now()}` : "",
        razorpay_signature: method === "razorpay" ? `sig_MOCK_${Date.now()}` : "",
        upi_txn_id: method === "upi" ? `upi_MOCK_${Date.now()}` : "",
      });
      toast.success("Payment successful!");
      refresh();
      navigate(`/receipt/${order.order_id}`);
    } catch (err) {
      toast.error(err.response?.data?.detail || "Checkout failed");
    }
    setLoading(false);
  };

  return (
    <div data-testid="checkout-page">
      <Header />
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="cw-overline">Checkout</div>
        <h1 className="font-serif text-6xl text-[#1A3626] mt-2">Almost there.</h1>

        <form onSubmit={submit} className="grid grid-cols-1 lg:grid-cols-3 gap-12 mt-10">
          <div className="lg:col-span-2 space-y-8">
            <div className="cw-card p-6">
              <h3 className="font-serif text-2xl text-[#1A3626] mb-4">Shipping address</h3>
              <div className="grid grid-cols-2 gap-3">
                {[
                  ["full_name", "Full name", "col-span-2"],
                  ["phone", "Phone", "col-span-2"],
                  ["line1", "Address", "col-span-2"],
                  ["city", "City"],
                  ["state", "State"],
                  ["pincode", "Pincode"],
                  ["country", "Country"],
                ].map(([k, l, span]) => (
                  <div key={k} className={span || ""}>
                    <label className="cw-overline">{l}</label>
                    <input required value={addr[k]} onChange={e => setAddr({...addr, [k]: e.target.value})} className="mt-1 w-full p-3 rounded-xl border border-[#E5E0D8] bg-white" data-testid={`addr-${k}`}/>
                  </div>
                ))}
              </div>
            </div>

            <div className="cw-card p-6">
              <h3 className="font-serif text-2xl text-[#1A3626] mb-4">Payment</h3>
              <div className="space-y-2">
                {[
                  { v: "razorpay", l: "Razorpay (Cards / Netbanking / Wallet)" },
                  { v: "upi", l: "UPI" },
                  { v: "cod", l: "Cash on delivery" },
                ].map(opt => (
                  <label key={opt.v} className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer ${method === opt.v ? "border-[#1A3626] bg-[#FCFAF5]" : "border-[#E5E0D8]"}`}>
                    <input type="radio" checked={method === opt.v} onChange={() => setMethod(opt.v)} data-testid={`pay-${opt.v}`}/>
                    <span className="text-sm font-semibold text-[#1A3626]">{opt.l}</span>
                  </label>
                ))}
              </div>
              {method === "upi" && (
                <input value={upiId} onChange={e => setUpiId(e.target.value)} placeholder="yourname@upi" className="mt-3 w-full p-3 rounded-xl border border-[#E5E0D8] bg-white" data-testid="upi-id"/>
              )}
              <p className="mt-3 text-xs text-[#57534E]">Note: Payment gateway is in TEST mode — no real charges.</p>
            </div>
          </div>

          <div className="cw-card p-6 h-fit sticky top-28">
            <h3 className="font-serif text-2xl text-[#1A3626]">Order</h3>
            <div className="mt-4 space-y-2 text-sm max-h-60 overflow-auto">
              {items.map(it => (
                <div key={it.product_id} className="flex justify-between gap-2">
                  <span className="truncate">{it.product.name} × {it.quantity}</span>
                  <span>{currency === "USD" ? `$${(it.product.price_usd*(1-(it.product.discount_pct||0)/100)*it.quantity).toFixed(2)}` : `₹${(it.product.price_inr*(1-(it.product.discount_pct||0)/100)*it.quantity).toFixed(0)}`}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-[#E5E0D8] text-sm space-y-1">
              <div className="flex justify-between"><span>Subtotal</span><span>{currency === "USD" ? `$${subtotal.toFixed(2)}` : `₹${subtotal.toFixed(0)}`}</span></div>
              <div className="flex justify-between"><span>Delivery</span><span>{currency === "USD" ? `$${delivery.toFixed(2)}` : `₹${delivery.toFixed(0)}`}</span></div>
              <div className="flex justify-between font-bold text-lg pt-2 border-t border-[#E5E0D8]"><span>Total</span><span data-testid="checkout-total">{currency === "USD" ? `$${(subtotal+delivery).toFixed(2)}` : `₹${(subtotal+delivery).toFixed(0)}`}</span></div>
            </div>
            <button type="submit" disabled={loading} className="cw-btn-primary w-full justify-center mt-6" data-testid="place-order-btn">{loading ? "Processing…" : "Place order"}</button>
          </div>
        </form>
      </section>
      <Footer />
    </div>
  );
};

export default CheckoutPage;
