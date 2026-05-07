import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import { api } from "../lib/api";
import { Check } from "lucide-react";

const PaymentReceiptPage = () => {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  useEffect(() => { api.get(`/orders/${orderId}`).then(r => setOrder(r.data)); }, [orderId]);

  if (!order) return <div className="min-h-screen"><Header/><div className="p-12">Loading…</div></div>;

  return (
    <div data-testid="receipt-page">
      <Header />
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="cw-card p-10">
          <div className="w-16 h-16 rounded-full bg-[#1A3626] text-white flex items-center justify-center"><Check size={28}/></div>
          <h1 className="font-serif text-5xl text-[#1A3626] mt-6">Order placed.</h1>
          <p className="text-[#57534E] mt-2">Thank you. Your chai is on its way.</p>
          <div className="mt-8 grid grid-cols-2 gap-4 text-sm">
            <div><div className="cw-overline">Order ID</div><div className="font-mono text-[#1A3626]" data-testid="receipt-order-id">{order.order_id}</div></div>
            <div><div className="cw-overline">Payment</div><div className="text-[#1A3626] uppercase">{order.payment_method}</div></div>
            <div><div className="cw-overline">Status</div><div className="text-[#1A3626] uppercase">{order.status}</div></div>
            <div><div className="cw-overline">Date</div><div className="text-[#1A3626]">{new Date(order.created_at).toLocaleString()}</div></div>
          </div>
          <div className="mt-8 pt-6 border-t border-[#E5E0D8]">
            <h3 className="cw-overline mb-3">Items</h3>
            {order.items.map((it, i) => (
              <div key={i} className="flex justify-between py-2 text-sm">
                <span>{it.name} × {it.quantity}</span>
                <span>{order.currency === 'USD' ? `$${(it.price_usd * it.quantity).toFixed(2)}` : `₹${(it.price_inr * it.quantity).toFixed(0)}`}</span>
              </div>
            ))}
            <div className="mt-3 pt-3 border-t border-[#E5E0D8] flex justify-between font-bold text-lg">
              <span>Total paid</span>
              <span>{order.currency === 'USD' ? `$${order.total_usd.toFixed(2)}` : `₹${order.total_inr.toFixed(0)}`}</span>
            </div>
          </div>
          <div className="mt-8 flex gap-3">
            <Link to="/dashboard/orders" className="cw-btn-primary">View orders</Link>
            <Link to="/shop" className="cw-btn-outline">Continue shopping</Link>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default PaymentReceiptPage;
