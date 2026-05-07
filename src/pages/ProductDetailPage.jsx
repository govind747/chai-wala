import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import { api } from "../lib/api";
import { useCart } from "../contexts/CartContext";
import { useAuth } from "../contexts/AuthContext";
import { useCurrency } from "../contexts/CurrencyContext";
import { Heart, Star, Truck, Minus, Plus, ThumbsUp } from "lucide-react";
import { toast } from "sonner";

const ProductDetailPage = () => {
  const { slug } = useParams();
  const { user } = useAuth();
  const { add } = useCart();
  const { format, currency } = useCurrency();

  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(0);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");

  useEffect(() => {
    api.get(`/products/${slug}`).then(r => { setProduct(r.data); setLikes(r.data.likes || 0); });
  }, [slug]);

  useEffect(() => {
    if (!product) return;
    api.get(`/products/${product.product_id}/comments`).then(r => setComments(r.data.items));
    if (user) api.get(`/products/${product.product_id}/like-status`).then(r => { setLiked(r.data.liked); setLikes(r.data.likes); });
  }, [product, user]);

  if (!product) return <div className="min-h-screen"><Header/><div className="max-w-7xl mx-auto p-12">Loading…</div></div>;

  const dp = product.discount_pct || 0;
  const eff = currency === "USD" ? product.price_usd * (1 - dp/100) : product.price_inr * (1 - dp/100);
  const total = eff * qty;

  const toggleLike = async () => {
    if (!user) return toast.error("Sign in to like");
    const r = await api.post(`/products/${product.product_id}/like`);
    setLiked(r.data.liked); setLikes(r.data.likes);
  };

  const postComment = async () => {
    if (!user) return toast.error("Sign in to comment");
    if (!newComment.trim()) return;
    const r = await api.post(`/products/${product.product_id}/comments`, { content: newComment });
    setComments([r.data, ...comments]);
    setNewComment("");
  };

  const likeComment = async (cid) => {
    if (!user) return toast.error("Sign in to like");
    const r = await api.post(`/comments/${cid}/like`);
    setComments(cs => cs.map(c => c.comment_id === cid ? { ...c, likes: r.data.likes } : c));
  };

  return (
    <div data-testid="product-detail-page">
      <Header />
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link to="/shop" className="text-sm text-[#57534E] hover:text-[#1A3626]">← Back to shop</Link>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-6">
          <div className="rounded-2xl overflow-hidden bg-[#FCFAF5] border border-[#E5E0D8] aspect-square">
            <img src={product.image} alt={product.name} className="w-full h-full object-cover"/>
          </div>
          <div>
            <div className="cw-overline">{product.category}</div>
            <h1 className="font-serif text-5xl text-[#1A3626] mt-2" data-testid="product-name">{product.name}</h1>
            <div className="flex items-center gap-3 mt-4 text-sm">
              <div className="flex items-center gap-1 text-[#C25934]"><Star size={16} fill="#C25934"/>{product.rating}</div>
              <span className="text-[#57534E]">· {product.weight_grams}g · {product.stock} in stock</span>
            </div>
            <p className="mt-6 text-[#57534E] leading-relaxed">{product.description}</p>

            <div className="mt-8 flex items-baseline gap-3">
              <span className="text-4xl font-bold text-[#1A3626]" data-testid="product-price">{format(product, qty)}</span>
              {dp > 0 && (
                <>
                  <span className="text-lg text-[#57534E] line-through">{format({ ...product, discount_pct: 0 }, qty)}</span>
                  <span className="cw-pill bg-[#C25934] text-white">-{dp}%</span>
                </>
              )}
            </div>
            <div className="text-xs text-[#57534E] mt-1">Delivery: {currency === 'USD' ? `$${product.delivery_usd.toFixed(2)}` : `₹${product.delivery_inr.toFixed(0)}`}</div>

            <div className="mt-6 flex items-center gap-4">
              <div className="flex items-center border border-[#E5E0D8] rounded-full">
                <button onClick={() => setQty(Math.max(1, qty - 1))} className="p-3" data-testid="qty-decrease"><Minus size={16}/></button>
                <span className="px-4 font-bold" data-testid="qty-value">{qty}</span>
                <button onClick={() => setQty(qty + 1)} className="p-3" data-testid="qty-increase"><Plus size={16}/></button>
              </div>
              <button onClick={() => add(product.product_id, qty)} className="cw-btn-primary flex-1 justify-center" data-testid="add-to-cart-button">Add to Cart</button>
              <button onClick={toggleLike} className={`p-3 rounded-full border ${liked ? 'bg-[#C25934] text-white border-[#C25934]' : 'border-[#E5E0D8]'}`} data-testid="like-button">
                <Heart size={18} fill={liked ? 'white' : 'none'}/>
              </button>
            </div>
            <div className="mt-2 text-sm text-[#57534E]"><Heart size={12} className="inline"/> {likes} likes</div>

            <div className="mt-8 pt-6 border-t border-[#E5E0D8] flex items-center gap-3 text-sm text-[#57534E]"><Truck size={16}/> Free delivery on orders over ₹999</div>
          </div>
        </div>

        {/* COMMENTS */}
        <div className="mt-20 max-w-3xl">
          <h2 className="font-serif text-3xl text-[#1A3626]">Reviews ({comments.length})</h2>
          <div className="mt-4 flex gap-3">
            <textarea value={newComment} onChange={e => setNewComment(e.target.value)} placeholder="Share your thoughts on this tea…" className="flex-1 p-3 rounded-xl border border-[#E5E0D8] bg-white" rows={3} data-testid="comment-input"/>
            <button onClick={postComment} className="cw-btn-primary self-end" data-testid="comment-submit">Post</button>
          </div>
          <div className="mt-8 space-y-4" data-testid="comments-list">
            {comments.map(c => (
              <div key={c.comment_id} className="p-4 rounded-xl bg-[#FCFAF5] border border-[#E5E0D8]">
                <div className="flex items-center gap-3">
                  {c.user_picture ? <img src={c.user_picture} className="w-9 h-9 rounded-full"/> : <div className="w-9 h-9 rounded-full bg-[#1A3626] text-white flex items-center justify-center text-sm">{c.user_name?.[0]}</div>}
                  <div>
                    <div className="font-semibold text-[#1A3626]">{c.user_name}</div>
                    <div className="text-xs text-[#57534E]">{new Date(c.created_at).toLocaleDateString()}</div>
                  </div>
                </div>
                <p className="mt-3 text-[#1C1917]">{c.content}</p>
                <button onClick={() => likeComment(c.comment_id)} className="mt-2 text-sm text-[#57534E] hover:text-[#C25934] flex items-center gap-1" data-testid={`comment-like-${c.comment_id}`}>
                  <ThumbsUp size={14}/> {c.likes}
                </button>
              </div>
            ))}
            {comments.length === 0 && <p className="text-[#57534E]">Be the first to review.</p>}
          </div>
        </div>
      </section>
      <Footer/>
    </div>
  );
};

export default ProductDetailPage;
