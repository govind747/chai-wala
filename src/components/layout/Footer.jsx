import React from "react";
import { Link } from "react-router-dom";
import { Instagram, Twitter, Facebook, Youtube } from "lucide-react";

const Footer = () => (
  <footer className="bg-[#1A3626] text-[#F5F2EA] mt-24" data-testid="site-footer">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
        <div>
          <div className="font-serif text-4xl tracking-tight">Chai Wala</div>
          <p className="mt-4 text-sm text-[#F5F2EA]/70 leading-relaxed">
            Hand-blended teas from the misty hills of India — straight to your kettle.
          </p>
          <div className="flex gap-3 mt-6">
            <a href="#" className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:bg-[#C25934] hover:border-[#C25934] transition-colors"><Instagram size={16}/></a>
            <a href="#" className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:bg-[#C25934] hover:border-[#C25934] transition-colors"><Twitter size={16}/></a>
            <a href="#" className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:bg-[#C25934] hover:border-[#C25934] transition-colors"><Facebook size={16}/></a>
            <a href="#" className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:bg-[#C25934] hover:border-[#C25934] transition-colors"><Youtube size={16}/></a>
          </div>
        </div>
        <div>
          <h4 className="cw-overline text-[#C25934]">Shop</h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link to="/shop?category=Masala">Masala Chai</Link></li>
            <li><Link to="/shop?category=Green">Green Teas</Link></li>
            <li><Link to="/shop?category=Black">Black Teas</Link></li>
            <li><Link to="/shop?category=Herbal">Herbal Infusions</Link></li>
            <li><Link to="/shop?category=White">White Teas</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="cw-overline text-[#C25934]">Company</h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link to="/about">Our Story</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/dashboard/support">Support</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="cw-overline text-[#C25934]">Newsletter</h4>
          <p className="mt-4 text-sm text-[#F5F2EA]/70">Brewing tips & limited drops in your inbox.</p>
          <form className="mt-4 flex gap-2">
            <input type="email" placeholder="you@chaiwala.com" className="flex-1 bg-white/10 border border-white/20 rounded-full px-4 py-2 text-sm placeholder:text-white/40" />
            <button type="button" className="bg-[#C25934] rounded-full px-4 py-2 text-sm font-semibold">→</button>
          </form>
        </div>
      </div>
      <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between gap-4 text-xs text-white/50">
        <span>© 2026 Chai Wala. Hand-poured in India.</span>
        <span>Crafted with love · Free shipping over ₹999</span>
      </div>
    </div>
  </footer>
);

export default Footer;
