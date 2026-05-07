// src/pages/HomePage.js
import React from "react";
import { Link } from "react-router-dom";
import { Eye, ArrowRight, Sparkles, Shield, Truck } from "lucide-react";
import { frames } from "../data/products";
import ProductCard from "../components/ProductCard";
import { FrameSVG } from "../components/FrameSVG";
import "./HomePage.css";

export default function HomePage() {
  return (
    <main className="page home-page">
      {/* HERO */}
      <section className="hero">
        <div className="hero-bg-frame">
          <FrameSVG shape="aviator" color="#D4AF37" size={700} opacity={0.03}
            style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)" }} />
        </div>

        <div className="container hero-content">
          <div className="hero-left">
            <p className="section-label fade-up" style={{ animationDelay: "0.1s" }}>
              Sri Lanka's First Premium Online Optician
            </p>
            <h1 className="display-heading hero-heading fade-up" style={{ animationDelay: "0.2s" }}>
              See the World<br />
              <em>Beautifully.</em>
            </h1>
            <p className="hero-sub fade-up" style={{ animationDelay: "0.3s" }}>
              Curated frames. Precision lenses. Delivered to your door.
              Upload your prescription — we handle the rest.
            </p>
            <div className="hero-ctas fade-up" style={{ animationDelay: "0.4s" }}>
              <Link to="/shop" className="btn-primary" style={{ fontSize: "0.85rem" }}>
                Shop Collection <ArrowRight size={16} />
              </Link>
              <Link to="/try-on" className="btn-outline ar-cta" style={{ fontSize: "0.85rem" }}>
                <Eye size={16} /> Try On with AR
              </Link>
            </div>

            <div className="hero-stats fade-up" style={{ animationDelay: "0.5s" }}>
              <div className="stat">
                <span className="stat-num">500+</span>
                <span className="stat-label">Frame Styles</span>
              </div>
              <div className="stat-div" />
              <div className="stat">
                <span className="stat-num">48hr</span>
                <span className="stat-label">Island Delivery</span>
              </div>
              <div className="stat-div" />
              <div className="stat">
                <span className="stat-num">100%</span>
                <span className="stat-label">Optician Verified</span>
              </div>
            </div>
          </div>

          <div className="hero-right fade-up" style={{ animationDelay: "0.3s" }}>
            <div className="hero-glass-card">
              <div className="hero-ar-preview">
                <FrameSVG shape="cat-eye" color="#D4AF37" size={280}
                  style={{ filter: "drop-shadow(0 0 30px rgba(212,175,55,0.3))" }} />
                <div className="hero-ar-label">
                  <Eye size={12} />
                  AR Try-On Available
                </div>
              </div>
              <div className="hero-card-detail">
                <span className="tag">Trending Now</span>
                <p style={{ marginTop: "0.5rem", fontFamily: "var(--font-display)", fontSize: "1.2rem" }}>
                  Sigiriya Cat-Eye
                </p>
                <p style={{ color: "var(--muted)", fontSize: "0.8rem", marginTop: "0.2rem" }}>
                  Acetate · 4 Colors
                </p>
                <p style={{ color: "var(--gold)", fontFamily: "var(--font-display)", fontSize: "1.1rem", marginTop: "0.5rem" }}>
                  Rs. 4,200
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AR BANNER */}
      <section className="ar-banner">
        <div className="container ar-banner-inner">
          <div className="ar-banner-icon">
            <Eye size={32} color="#D4AF37" />
          </div>
          <div>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.6rem", marginBottom: "0.3rem" }}>
              Try Before You Buy — Virtually
            </h2>
            <p style={{ color: "var(--muted)", fontSize: "0.88rem" }}>
              Our AR try-on uses your camera to show exactly how frames look on your face. Sri Lanka's first.
            </p>
          </div>
          <Link to="/try-on" className="btn-primary">
            Launch AR <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* FEATURED COLLECTION */}
      <section className="featured-section">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="section-label">Our Collection</p>
              <h2 className="display-heading" style={{ fontSize: "2.8rem" }}>
                Handpicked Frames
              </h2>
            </div>
            <Link to="/shop" className="btn-outline">
              View All <ArrowRight size={14} />
            </Link>
          </div>

          <div className="product-grid">
            {frames.slice(0, 6).map((f, i) => (
              <div key={f.id} className="fade-up" style={{ animationDelay: `${i * 0.08}s` }}>
                <ProductCard product={f} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="how-section">
        <div className="container">
          <p className="section-label" style={{ textAlign: "center" }}>Simple Process</p>
          <h2 className="display-heading" style={{ fontSize: "2.5rem", textAlign: "center", marginBottom: "3rem" }}>
            From Browse to Doorstep
          </h2>
          <div className="steps-grid">
            {[
              { n: "01", icon: <Eye size={28} />, title: "Browse & Try AR", desc: "Explore 500+ frames. Use AR try-on to see how they look on your actual face." },
              { n: "02", icon: "📋", title: "Upload Prescription", desc: "Upload a photo of your prescription or enter values manually. Verified by our opticians." },
              { n: "03", icon: "🔬", title: "Choose Your Lenses", desc: "Single vision, bifocal, progressive, blue-light block — tailored to your lifestyle." },
              { n: "04", icon: <Truck size={28} />, title: "Island-Wide Delivery", desc: "We craft your glasses and deliver within 48 hours anywhere in Sri Lanka." },
            ].map((step) => (
              <div className="step-card" key={step.n}>
                <span className="step-num">{step.n}</span>
                <div className="step-icon">
                  {typeof step.icon === "string" ? step.icon : step.icon}
                </div>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.25rem", marginBottom: "0.5rem" }}>
                  {step.title}
                </h3>
                <p style={{ color: "var(--muted)", fontSize: "0.85rem", lineHeight: 1.7 }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRUST BADGES */}
      <section className="trust-section">
        <div className="container trust-inner">
          {[
            { icon: <Shield size={22} />, title: "Optician Verified", desc: "Every prescription reviewed by a licensed optician" },
            { icon: <Truck size={22} />, title: "Free Delivery", desc: "Free island-wide delivery on all orders" },
            { icon: <Sparkles size={22} />, title: "14-Day Returns", desc: "Not happy? Return within 14 days, no questions" },
          ].map((b) => (
            <div className="trust-badge" key={b.title}>
              <div className="trust-icon">{b.icon}</div>
              <div>
                <p style={{ fontWeight: 500, fontSize: "0.9rem" }}>{b.title}</p>
                <p style={{ color: "var(--muted)", fontSize: "0.78rem" }}>{b.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container footer-inner">
          <div>
            <p style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem", color: "var(--gold)" }}>drishti</p>
            <p style={{ color: "var(--muted)", fontSize: "0.78rem", marginTop: "0.3rem" }}>
              Sri Lanka's premium online eyewear destination
            </p>
          </div>
          <p style={{ color: "var(--muted)", fontSize: "0.75rem" }}>
            © 2025 Drishti Eyewear · Colombo, Sri Lanka
          </p>
        </div>
      </footer>
    </main>
  );
}
