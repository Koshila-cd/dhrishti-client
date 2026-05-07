// src/components/Navbar.js
import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ShoppingBag, Eye, Menu, X } from "lucide-react";
import { useCart } from "../context/CartContext";
import "./Navbar.css";

// Custom cursor effect
function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [ringPos, setRingPos] = useState({ x: -100, y: -100 });

  useEffect(() => {
    const onMove = (e) => setPos({ x: e.clientX, y: e.clientY });
    const onMoveDelay = (e) => setTimeout(() => setRingPos({ x: e.clientX, y: e.clientY }), 60);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mousemove", onMoveDelay);
    return () => { window.removeEventListener("mousemove", onMove); window.removeEventListener("mousemove", onMoveDelay); };
  }, []);

  return (
    <>
      <div className="cursor" style={{ left: pos.x, top: pos.y }} />
      <div className="cursor-ring" style={{ left: ringPos.x, top: ringPos.y }} />
    </>
  );
}

// Brand Logo SVG
export function DrishtiLogo({ size = 36 }) {
  return (
    <svg width={size * 2.8} height={size} viewBox="0 0 140 50" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Eye/lens mark */}
      <ellipse cx="25" cy="25" rx="18" ry="14" stroke="#D4AF37" strokeWidth="1.5" fill="none"/>
      {/* Inner pupil */}
      <circle cx="25" cy="25" r="7" fill="#D4AF37" opacity="0.15"/>
      <circle cx="25" cy="25" r="4" fill="#D4AF37"/>
      {/* Light reflection */}
      <circle cx="28" cy="22" r="1.5" fill="#F0D98A"/>
      {/* Ceylon lotus petal hint on top of lens */}
      <path d="M25 11 C22 7 18 8 19 11 C21 9 25 11 25 11Z" fill="#D4AF37" opacity="0.6"/>
      <path d="M25 11 C28 7 32 8 31 11 C29 9 25 11 25 11Z" fill="#D4AF37" opacity="0.6"/>
      {/* Brand name */}
      <text x="52" y="30" fontFamily="Cormorant Garamond, serif" fontSize="22" fontWeight="600" fill="#F0EDE4" letterSpacing="-0.5">
        drishti
      </text>
      {/* Tagline dot */}
      <circle cx="52" cy="38" r="1.5" fill="#D4AF37"/>
      <text x="58" y="41" fontFamily="DM Sans, sans-serif" fontSize="7.5" fill="#D4AF37" letterSpacing="2">
        EYEWEAR
      </text>
    </svg>
  );
}

export default function Navbar() {
  const { totalItems } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [location]);

  return (
    <>
      <CustomCursor />
      <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
        <div className="nav-inner">
          <Link to="/" className="nav-logo">
            <DrishtiLogo size={32} />
          </Link>

          <div className="nav-links">
            <Link to="/shop" className={location.pathname === "/shop" ? "active" : ""}>Collection</Link>
            <Link to="/try-on" className={`nav-ar ${location.pathname === "/try-on" ? "active" : ""}`}>
              <Eye size={14} />
              AR Try-On
            </Link>
            <Link to="/shop?cat=frames">Frames</Link>
            <Link to="/shop?cat=lenses">Lenses</Link>
          </div>

          <div className="nav-right">
            <Link to="/cart" className="nav-cart">
              <ShoppingBag size={20} />
              {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
            </Link>
            <button className="nav-menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="mobile-menu">
            <Link to="/shop">Collection</Link>
            <Link to="/try-on">AR Try-On 👁️</Link>
            <Link to="/shop?cat=frames">Frames</Link>
            <Link to="/shop?cat=lenses">Lenses</Link>
            <Link to="/cart">Cart ({totalItems})</Link>
          </div>
        )}
      </nav>
    </>
  );
}
