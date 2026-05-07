import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import ProductCard from "../components/ProductCard";
import { api } from "../lib/api";
import { ChevronLeft, ChevronRight } from "lucide-react";

const CATEGORIES = ["All", "Masala", "Black", "Green", "Herbal", "Oolong", "White"];
const SORTS = [
  { value: "newest", label: "Newest" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
  { value: "name_asc", label: "Name A-Z" },
  { value: "rating_desc", label: "Top Rated" },
];

const ShopPage = () => {
  const [params, setParams] = useSearchParams();
  const category = params.get("category") || "All";
  const sort = params.get("sort") || "newest";
  const page = parseInt(params.get("page") || "1", 10);
  const q = params.get("q") || "";

  const [data, setData] = useState({ items: [], total: 0, total_pages: 1 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const qs = new URLSearchParams({ category, sort, page, page_size: 20 });
    if (q) qs.set("q", q);
    api.get(`/products?${qs.toString()}`).then(r => setData(r.data)).finally(() => setLoading(false));
  }, [category, sort, page, q]);

  const setParam = (k, v) => {
    const np = new URLSearchParams(params);
    if (v) np.set(k, v); else np.delete(k);
    if (k !== "page") np.set("page", "1");
    setParams(np);
  };

  return (
    <div data-testid="shop-page">
      <Header />
      <section className="bg-[#F5F2EA] border-b border-[#E5E0D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="cw-overline">Shop · {data.total} items</div>
          <h1 className="font-serif text-6xl sm:text-7xl mt-2 text-[#1A3626]">All Teas</h1>
          <p className="mt-3 text-[#57534E] max-w-xl">Curated from estates across India and beyond. Filter by category, sort by what matters.</p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-wrap gap-3 items-center justify-between mb-8">
          <div className="flex flex-wrap gap-2" data-testid="category-filters">
            {CATEGORIES.map(c => (
              <button key={c}
                onClick={() => setParam("category", c === "All" ? "" : c)}
                className={`px-4 py-2 rounded-full text-sm font-semibold border transition ${ (category === c || (c === 'All' && !params.get('category'))) ? 'bg-[#1A3626] text-white border-[#1A3626]' : 'bg-transparent text-[#1A3626] border-[#E5E0D8] hover:border-[#1A3626]'}`}
                data-testid={`filter-${c.toLowerCase()}`}>
                {c}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <input
              defaultValue={q}
              placeholder="Search teas…"
              onKeyDown={(e) => e.key === "Enter" && setParam("q", e.target.value)}
              className="px-4 py-2 rounded-full border border-[#E5E0D8] bg-white text-sm w-48"
              data-testid="search-input"
            />
            <select
              value={sort}
              onChange={(e) => setParam("sort", e.target.value)}
              className="px-4 py-2 rounded-full border border-[#E5E0D8] bg-white text-sm"
              data-testid="sort-select"
            >
              {SORTS.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
            </select>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8">
            {Array.from({ length: 8 }).map((_, i) => <div key={i} className="aspect-[4/5] rounded-2xl bg-[#FCFAF5] border border-[#E5E0D8] animate-pulse"/>)}
          </div>
        ) : data.items.length === 0 ? (
          <p className="text-center py-20 text-[#57534E]" data-testid="no-results">No teas match your filter.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8" data-testid="product-grid">
            {data.items.map((p, i) => <ProductCard key={p.product_id} product={p} index={(page - 1) * 20 + i}/>)}
          </div>
        )}

        {/* PAGINATION */}
        {data.total_pages > 1 && (
          <div className="mt-16 flex items-center justify-center gap-2" data-testid="pagination">
            <button disabled={page === 1} onClick={() => setParam("page", String(page - 1))}
              className="p-2 rounded-full border border-[#E5E0D8] disabled:opacity-30" data-testid="pagination-prev">
              <ChevronLeft size={18}/>
            </button>
            {Array.from({ length: data.total_pages }, (_, i) => i + 1).map(n => (
              <button key={n} onClick={() => setParam("page", String(n))}
                className={`w-10 h-10 rounded-full text-sm font-semibold ${n === page ? 'bg-[#1A3626] text-white' : 'border border-[#E5E0D8] text-[#1A3626] hover:bg-[#FCFAF5]'}`}
                data-testid={`pagination-page-${n}`}>{n}</button>
            ))}
            <button disabled={page === data.total_pages} onClick={() => setParam("page", String(page + 1))}
              className="p-2 rounded-full border border-[#E5E0D8] disabled:opacity-30" data-testid="pagination-next">
              <ChevronRight size={18}/>
            </button>
          </div>
        )}
      </section>

      <Footer />
    </div>
  );
};

export default ShopPage;
