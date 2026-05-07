import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { ShoppingBag, User, Menu, X, LogOut, Search } from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";
import { useCart } from "../../contexts/CartContext";
import { useCurrency } from "../../contexts/CurrencyContext";

const Header = () => {
  const { user, logout } = useAuth();
  const { count } = useCart();
  const { currency, setCurrency } = useCurrency();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const links = [
    { to: "/", label: "Home" },
    { to: "/shop", label: "Shop" },
    { to: "/about", label: "About" },
    { to: "/contact", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-[#F5F2EA]/80 border-b border-[#E5E0D8]" data-testid="site-header">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-20">
        <Link to="/" className="flex items-center gap-2" data-testid="logo-link">
          <div className="w-9 h-9 rounded-full bg-[#1A3626] flex items-center justify-center text-white font-serif text-xl">च</div>
          <span className="font-serif text-2xl text-[#1A3626] tracking-tight">Chai Wala</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === "/"}
              className={({ isActive }) => `text-sm font-semibold tracking-wide transition-colors ${isActive ? 'text-[#C25934]' : 'text-[#1A3626] hover:text-[#C25934]'}`}
              data-testid={`nav-${l.label.toLowerCase()}`}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            className="bg-transparent border border-[#E5E0D8] rounded-full text-xs font-bold tracking-wider px-3 py-1.5 cursor-pointer hover:border-[#1A3626]"
            data-testid="currency-switcher"
          >
            <option value="INR">₹ INR</option>
            <option value="USD">$ USD</option>
          </select>

          <Link to="/cart" className="relative p-2 hover:opacity-70" data-testid="cart-icon">
            <ShoppingBag size={20} />
            {count > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#C25934] text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center" data-testid="cart-count">{count}</span>
            )}
          </Link>

          {user ? (
            <div className="hidden md:flex items-center gap-2">
              <Link to="/dashboard" className="flex items-center gap-2 hover:opacity-70" data-testid="user-menu">
                {user.picture ? (
                  <img src={user.picture} alt={user.name} className="w-8 h-8 rounded-full object-cover" />
                ) : (
                  <div className="w-8 h-8 rounded-full bg-[#1A3626] text-white flex items-center justify-center text-xs">{user.name?.[0]}</div>
                )}
              </Link>
              <button onClick={() => { logout(); navigate('/'); }} className="p-2" data-testid="logout-btn"><LogOut size={18}/></button>
            </div>
          ) : (
            <Link to="/login" className="hidden md:inline-flex cw-btn-outline text-sm py-2 px-4" data-testid="login-link">Sign in</Link>
          )}

          <button onClick={() => setOpen(!open)} className="md:hidden p-2" data-testid="mobile-menu-toggle">
            {open ? <X size={22}/> : <Menu size={22}/>}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-[#E5E0D8] bg-[#F5F2EA]" data-testid="mobile-menu">
          <div className="px-4 py-3 flex flex-col gap-2">
            {links.map(l => (
              <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="py-2 text-[#1A3626] font-semibold">{l.label}</Link>
            ))}
            {user ? (
              <Link to="/dashboard" onClick={() => setOpen(false)} className="py-2 text-[#1A3626] font-semibold">Dashboard</Link>
            ) : (
              <Link to="/login" onClick={() => setOpen(false)} className="py-2 text-[#C25934] font-semibold">Sign in</Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
