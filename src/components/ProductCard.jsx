import React from "react";
import { Link } from "react-router-dom";
import { useCurrency } from "../contexts/CurrencyContext";
import { Heart } from "lucide-react";

const ProductCard = ({ product, index }) => {
  const { format } = useCurrency();
  const num = String((index ?? 0) + 1).padStart(2, "0");
  const dp = product.discount_pct || 0;

  return (
    <Link to={`/product/${product.slug}`} className="block group" data-testid={`product-card-${product.slug}`}>
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#FCFAF5] border border-[#E5E0D8]">
        <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
        <div className="absolute top-4 left-4 text-xs font-bold tracking-widest text-[#1A3626] bg-[#F5F2EA]/80 backdrop-blur px-3 py-1 rounded-full">{num}</div>
        <div className="absolute top-4 right-4 cw-overline bg-[#F5F2EA]/80 backdrop-blur px-3 py-1 rounded-full">{product.category}</div>
        {dp > 0 && (
          <div className="absolute bottom-4 left-4 bg-[#C25934] text-white text-xs font-bold px-3 py-1 rounded-full">-{dp}%</div>
        )}
      </div>
      <div className="mt-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="font-serif text-xl text-[#1A3626] leading-tight">{product.name}</h3>
          <p className="text-sm text-[#57534E] mt-1 line-clamp-1">{product.description}</p>
        </div>
        <div className="text-right">
          <div className="font-bold text-[#1A3626]">{format(product)}</div>
          {dp > 0 && <div className="text-xs text-[#57534E] line-through">{format({ ...product, discount_pct: 0 })}</div>}
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
