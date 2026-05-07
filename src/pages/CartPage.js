// src/pages/CartPage.js
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from "lucide-react";
import { useCart } from "../context/CartContext";
import { FrameSVG } from "../components/FrameSVG";
import { colorMap, frames } from "../data/products";
import "./CartPage.css";

export default function CartPage() {
  const { items, removeItem, updateQty, totalPrice, totalItems } = useCart();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <main className="page cart-page">
        <div className="container cart-empty">
          <ShoppingBag size={56} color="var(--muted)" />
          <h2 className="display-heading" style={{ fontSize: "2rem", margin: "1rem 0 0.5rem" }}>
            Your cart is empty
          </h2>
          <p style={{ color: "var(--muted)", marginBottom: "2rem" }}>
            Find your perfect pair and add them here.
          </p>
          <Link to="/shop" className="btn-primary">Browse Frames <ArrowRight size={16} /></Link>
        </div>
      </main>
    );
  }

  return (
    <main className="page cart-page">
      <div className="container">
        <div className="cart-header">
          <h1 className="display-heading" style={{ fontSize: "2.8rem" }}>Your Cart</h1>
          <span style={{ color: "var(--muted)", fontSize: "0.85rem" }}>
            {totalItems} item{totalItems !== 1 ? "s" : ""}
          </span>
        </div>

        <div className="cart-layout">
          {/* ITEMS */}
          <div className="cart-items">
            {items.map((item) => {
              const frame = frames.find((f) => f.id === item.id);
              return (
                <div key={item.cartKey} className="cart-item">
                  <div className="cart-item-visual">
                    <FrameSVG
                      shape={item.arShape || "square"}
                      color={colorMap[item.color] || "#888"}
                      size={120}
                    />
                  </div>
                  <div className="cart-item-details">
                    <div className="cart-item-top">
                      <div>
                        <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem" }}>{item.name}</h3>
                        <p style={{ color: "var(--muted)", fontSize: "0.78rem", marginTop: "0.2rem" }}>
                          {item.color} · {item.lensName}
                        </p>
                        {item.prescription && (
                          <p style={{ color: "var(--gold)", fontSize: "0.72rem", marginTop: "0.3rem" }}>
                            📋 Prescription: {typeof item.prescription === "string" ? item.prescription : "Entered manually"}
                          </p>
                        )}
                      </div>
                      <button onClick={() => removeItem(item.cartKey)} className="cart-remove">
                        <Trash2 size={16} />
                      </button>
                    </div>

                    <div className="cart-item-bottom">
                      <div className="cart-qty">
                        <button onClick={() => updateQty(item.cartKey, item.qty - 1)} disabled={item.qty <= 1}>
                          <Minus size={14} />
                        </button>
                        <span>{item.qty}</span>
                        <button onClick={() => updateQty(item.cartKey, item.qty + 1)}>
                          <Plus size={14} />
                        </button>
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <p className="price-main">Rs. {(item.totalPrice * item.qty).toLocaleString()}</p>
                        {item.qty > 1 && (
                          <p style={{ color: "var(--muted)", fontSize: "0.72rem" }}>
                            Rs. {item.totalPrice.toLocaleString()} each
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* SUMMARY */}
          <div className="cart-summary">
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.4rem", marginBottom: "1.5rem" }}>
              Order Summary
            </h2>

            <div className="summary-rows">
              {items.map((item) => (
                <div className="summary-row" key={item.cartKey}>
                  <span style={{ color: "var(--muted)", fontSize: "0.82rem" }}>
                    {item.name} × {item.qty}
                  </span>
                  <span style={{ fontSize: "0.82rem" }}>Rs. {(item.totalPrice * item.qty).toLocaleString()}</span>
                </div>
              ))}
              <div className="summary-row">
                <span style={{ color: "var(--muted)", fontSize: "0.82rem" }}>Delivery</span>
                <span style={{ color: "var(--gold)", fontSize: "0.82rem" }}>Free</span>
              </div>
              <div className="summary-row summary-total">
                <span>Total</span>
                <span className="price-main">Rs. {totalPrice.toLocaleString()}</span>
              </div>
            </div>

            <button
              className="btn-primary"
              style={{ width: "100%", justifyContent: "center", padding: "1.1rem", marginTop: "1.5rem", fontSize: "0.9rem" }}
              onClick={() => navigate("/checkout")}
            >
              Proceed to Checkout <ArrowRight size={16} />
            </button>

            <p style={{ textAlign: "center", color: "var(--muted)", fontSize: "0.72rem", marginTop: "1rem" }}>
              🔒 Secure checkout · Prescription verified by optician
            </p>

            <Link to="/shop" className="cart-continue">
              ← Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
