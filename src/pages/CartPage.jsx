import React from "react";
import { Link, useNavigate } from "react-router-dom";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import { useCart } from "../contexts/CartContext";
import { useAuth } from "../contexts/AuthContext";
import { useCurrency } from "../contexts/CurrencyContext";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";

const CartPage = () => {
  const { items, update, clear, count } = useCart();
  const { user } = useAuth();
  const { currency, format } = useCurrency();
  const navigate = useNavigate();

  const subtotal = items.reduce((s, it) => {
    const dp = it.product.discount_pct || 0;
    const pr = currency === "USD" ? it.product.price_usd : it.product.price_inr;
    return s + pr * (1 - dp / 100) * it.quantity;
  }, 0);

  const delivery = items.reduce(
    (s, it) =>
      s +
      (currency === "USD"
        ? it.product.delivery_usd
        : it.product.delivery_inr) *
        it.quantity,
    0
  );

  return (
    <div data-testid="cart-page">
      <Header />
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="cw-overline">Cart · {count} items</div>
        <h1 className="font-serif text-6xl text-[#1A3626] mt-2">Your bag.</h1>

        {items.length === 0 ? (
          <div className="mt-20 text-center" data-testid="empty-cart">
            <ShoppingBag size={48} className="mx-auto text-[#E5E0D8]" />
            <p className="mt-4 text-[#57534E]">Your cart is empty.</p>
            <Link to="/shop" className="cw-btn-primary inline-flex mt-6">
              Browse teas
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-4" data-testid="cart-items">
              {items.map((it) => (
                <div
                  key={it.product_id}
                  className="flex gap-4 cw-card p-4"
                  data-testid={`cart-item-${it.product_id}`}
                >
                  <img
                    src={it.product.image}
                    alt={it.product.name}
                    className="w-24 h-24 object-cover rounded-xl"
                  />
                  <div className="flex-1">
                    <Link
                      to={`/product/${it.product.slug}`}
                      className="font-serif text-xl text-[#1A3626] hover:text-[#C25934]"
                    >
                      {it.product.name}
                    </Link>
                    <div className="text-xs cw-overline mt-1">
                      {it.product.category}
                    </div>
                    <div className="mt-3 flex items-center gap-4">
                      <div className="flex items-center border border-[#E5E0D8] rounded-full">
                        <button
                          onClick={() =>
                            update(it.product_id, Math.max(1, it.quantity - 1))
                          }
                          className="p-2"
                          data-testid={`decrease-${it.product_id}`}
                        >
                          <Minus size={14} />
                        </button>
                        <span
                          className="px-3 text-sm font-bold"
                          data-testid={`qty-${it.product_id}`}
                        >
                          {it.quantity}
                        </span>
                        <button
                          onClick={() => update(it.product_id, it.quantity + 1)}
                          className="p-2"
                          data-testid={`increase-${it.product_id}`}
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <button
                        onClick={() => update(it.product_id, 0)}
                        className="p-2 text-[#57534E] hover:text-red-500"
                        data-testid={`remove-${it.product_id}`}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-[#1A3626]">
                      {format(it.product, it.quantity)}
                    </div>
                    {(it.product.discount_pct || 0) > 0 && (
                      <div className="text-xs text-[#57534E] line-through">
                        {format(
                          { ...it.product, discount_pct: 0 },
                          it.quantity
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))}
              <button
                onClick={clear}
                className="text-sm text-[#57534E] hover:text-red-500"
                data-testid="clear-cart"
              >
                Clear cart
              </button>
            </div>

            <div className="cw-card p-6 h-fit sticky top-28">
              <h3 className="font-serif text-2xl text-[#1A3626]">Summary</h3>
              <div className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>
                    {currency === "USD"
                      ? `$${subtotal.toFixed(2)}`
                      : `₹${subtotal.toFixed(0)}`}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery</span>
                  <span>
                    {currency === "USD"
                      ? `$${delivery.toFixed(2)}`
                      : `₹${delivery.toFixed(0)}`}
                  </span>
                </div>
                <div className="flex justify-between font-bold text-lg pt-2 border-t border-[#E5E0D8]">
                  <span>Total</span>
                  <span data-testid="cart-total">
                    {currency === "USD"
                      ? `$${(subtotal + delivery).toFixed(2)}`
                      : `₹${(subtotal + delivery).toFixed(0)}`}
                  </span>
                </div>
              </div>
              {user ? (
                <button
                  onClick={() => navigate("/checkout")}
                  className="cw-btn-primary w-full justify-center mt-6"
                  data-testid="checkout-btn"
                >
                  Proceed to checkout
                </button>
              ) : (
                <Link
                  to="/login"
                  className="cw-btn-primary w-full justify-center mt-6 inline-flex"
                  data-testid="login-to-checkout"
                >
                  Sign in to checkout
                </Link>
              )}
            </div>
          </div>
        )}
      </section>
      <Footer />
    </div>
  );
};

export default CartPage;
