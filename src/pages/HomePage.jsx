import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import ProductCard from "../components/ProductCard";
import { api } from "../lib/api";
import { ArrowRight } from "lucide-react";

const HomePage = () => {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    api.get("/products?page=1&page_size=6&sort=rating_desc").then(r => setProducts(r.data.items)).catch(() => {});
  }, []);

  return (
    <div data-testid="home-page">
      <Header />

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{backgroundImage: "url('https://images.unsplash.com/photo-1566109974939-9fa72c000c89?w=2000&q=80')"}} />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-[#F5F2EA]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-40 text-white">
          <div className="grid grid-cols-12 gap-4 items-end">
            <div className="col-span-3 hidden md:block">
              <div className="text-7xl font-serif leading-none">26</div>
              <div className="cw-overline text-white/80 mt-2">Premium Blends</div>
            </div>
            <div className="col-span-12 md:col-span-6 text-center">
              <div className="cw-overline text-white/80">Hand-blended in India</div>
              <h1 className="font-serif text-7xl sm:text-8xl lg:text-[10rem] leading-none mt-2">Chai Wala</h1>
              <p className="mt-6 text-lg text-white/85 max-w-md mx-auto">Brew your perfect cup of Indian chai at home — with leaves picked from the misty hills of Assam, Darjeeling & Nilgiri.</p>
              <Link to="/shop" className="inline-flex items-center gap-2 mt-8 cw-btn-secondary" data-testid="hero-shop-btn">
                Shop the collection <ArrowRight size={18}/>
              </Link>
            </div>
            <div className="col-span-3 hidden md:block text-right">
              <div className="cw-overline text-white/80">House of</div>
              <div className="text-7xl font-serif leading-none">12</div>
              <div className="cw-overline text-white/80 mt-2">Tea estates</div>
            </div>
          </div>
          <div className="mt-20 flex items-end justify-between">
            <div>
              <div className="text-6xl font-serif">2.5K</div>
              <div className="cw-overline text-white/80">Trusted Customers</div>
            </div>
          </div>
        </div>
      </section>

      {/* MENU ROW */}
      <section className="bg-[#FCFAF5] border-y border-[#E5E0D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-2 md:grid-cols-5 gap-4 text-sm">
          {[
            { k: "Signature", v: "Masala Chai" },
            { k: "Tea Powder", v: "Ceremonial" },
            { k: "Tea Kit", v: "Starter Set" },
            { k: "Events", v: "Spring 2026" },
            { k: "Merchandise", v: "Kulhads" },
          ].map((m, i) => (
            <div key={i} className="flex flex-col">
              <span className="cw-overline">{m.k}</span>
              <span className="font-serif text-xl text-[#1A3626] mt-1">{m.v}</span>
            </div>
          ))}
        </div>
      </section>

      {/* NO HASSLE */}
      <section className="py-24 bg-[#F5F2EA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-7xl sm:text-9xl text-[#1A3626] tracking-tighter leading-none">NO&nbsp;HASSLE</h2>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            <div className="flex flex-wrap gap-3">
              {[
                { c: "#7C3F87", t: "Pure Leaf" },
                { c: "#E87A5D", t: "Spice Blend" },
                { c: "#4FA89D", t: "Two ways to love" },
                { c: "#C25934", t: "Snack approved" },
                { c: "#4A6B7C", t: "Banana Chai" },
              ].map((p, i) => (
                <span key={i} className="cw-pill text-white" style={{background: p.c}}>{p.t}</span>
              ))}
            </div>
            <div className="rounded-2xl overflow-hidden aspect-square">
              <img src="https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=900&q=80" className="w-full h-full object-cover" alt="brew"/>
            </div>
            <div>
              <p className="text-lg text-[#1A3626] leading-relaxed">Not just chai—your daily comfort, made easy and sent home.</p>
              <Link to="/shop" className="cw-btn-primary mt-6 inline-flex" data-testid="no-hassle-cta">Order now</Link>
            </div>
          </div>
        </div>
      </section>

      {/* SIGNATURE PRODUCTS */}
      <section className="py-24 bg-[#8BA888]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between flex-wrap gap-4">
            <h2 className="font-serif text-6xl sm:text-8xl text-[#1A3626] tracking-tighter leading-none">SIG <span className="text-[#C25934]">MENU</span></h2>
            <Link to="/shop" className="cw-btn-primary" data-testid="explore-products-cta">Explore all products</Link>
          </div>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((p, i) => <ProductCard key={p.product_id} product={p} index={i}/>)}
          </div>
        </div>
      </section>

      {/* FEATURE GRID */}
      <section className="py-24 bg-[#FCFAF5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { t: "Premium Leaf", d: "Zero additives, zero nonsense — just clean tea.", img: "https://images.unsplash.com/photo-1597481499750-3e6b22637e12?w=600&q=80" },
            { t: "Spill Proof", d: "Vacuum-sealed pouches arrive without a single leaf lost.", img: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&q=80" },
            { t: "Fast Delivery", d: "Your fix arrives fresh, fast and flawless.", img: "https://images.unsplash.com/photo-1559047019-08b2e4f0d2bd?w=600&q=80" },
          ].map((f, i) => (
            <div key={i} className="cw-card p-6">
              <div className="cw-overline">{`0${i+1}`}</div>
              <h3 className="font-serif text-3xl mt-2 text-[#1A3626]">{f.t}</h3>
              <p className="mt-2 text-[#57534E] text-sm">{f.d}</p>
              <div className="mt-4 rounded-xl overflow-hidden aspect-[16/10]">
                <img src={f.img} className="w-full h-full object-cover" alt={f.t}/>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ECO RESPECT MARQUEE */}
      <section className="py-16 overflow-hidden bg-[#F5F2EA]">
        <div className="cw-marquee gap-32 text-[#1A3626]">
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i} className="font-serif text-7xl md:text-9xl whitespace-nowrap opacity-90 italic">eco-respect &nbsp;·&nbsp;</span>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HomePage;
