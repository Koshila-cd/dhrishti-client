// src/pages/CheckoutPage.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Lock, ArrowRight, Check } from "lucide-react";
import { useCart } from "../context/CartContext";
import "./CheckoutPage.css";

// Stripe test card: 4242 4242 4242 4242
const STRIPE_KEY = "pk_test_YOUR_PUBLISHABLE_KEY_HERE";

// Steps
const STEPS = ["Delivery", "Payment", "Review"];

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);

  const [delivery, setDelivery] = useState({
    firstName: "", lastName: "", email: "", phone: "",
    address: "", city: "", district: "", postalCode: "",
  });

  const [payment, setPayment] = useState({
    cardNumber: "", expiry: "", cvc: "", nameOnCard: "",
  });

  const handleDelivery = (e) => setDelivery((p) => ({ ...p, [e.target.name]: e.target.value }));
  const handlePayment = (e) => setPayment((p) => ({ ...p, [e.target.name]: e.target.value }));

  // Format card number
  const formatCard = (val) => val.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
  const formatExpiry = (val) => {
    const clean = val.replace(/\D/g, "").slice(0, 4);
    return clean.length > 2 ? `${clean.slice(0, 2)}/${clean.slice(2)}` : clean;
  };

  const simulatePayment = async () => {
    setLoading(true);
    // In production: call your backend /create-payment-intent, then stripe.confirmCardPayment
    await new Promise((r) => setTimeout(r, 2000));
    setLoading(false);
    clearCart();
    navigate("/order-success");
  };

  const districts = [
    "Colombo","Gampaha","Kalutara","Kandy","Matale","Nuwara Eliya",
    "Galle","Matara","Hambantota","Jaffna","Kilinochchi","Mannar",
    "Vavuniya","Mullaitivu","Batticaloa","Ampara","Trincomalee",
    "Kurunegala","Puttalam","Anuradhapura","Polonnaruwa","Badulla",
    "Moneragala","Ratnapura","Kegalle"
  ];

  return (
    <main className="page checkout-page">
      <div className="container">
        <h1 className="display-heading" style={{ fontSize: "2.5rem", padding: "3rem 0 2rem" }}>
          Checkout
        </h1>

        {/* Step indicator */}
        <div className="checkout-steps">
          {STEPS.map((s, i) => (
            <React.Fragment key={s}>
              <div className={`step-dot ${i <= step ? "active" : ""} ${i < step ? "done" : ""}`}>
                {i < step ? <Check size={14} /> : i + 1}
              </div>
              <span className={`step-label ${i <= step ? "active" : ""}`}>{s}</span>
              {i < STEPS.length - 1 && <div className={`step-line ${i < step ? "active" : ""}`} />}
            </React.Fragment>
          ))}
        </div>

        <div className="checkout-layout">
          {/* LEFT: Forms */}
          <div className="checkout-left">

            {/* STEP 0 — Delivery */}
            {step === 0 && (
              <div className="checkout-form fade-up">
                <h2 className="checkout-section-title">Delivery Details</h2>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">First Name</label>
                    <input className="form-input" name="firstName" value={delivery.firstName} onChange={handleDelivery} placeholder="Koshila" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Last Name</label>
                    <input className="form-input" name="lastName" value={delivery.lastName} onChange={handleDelivery} placeholder="Dissanayake" />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Email</label>
                    <input className="form-input" type="email" name="email" value={delivery.email} onChange={handleDelivery} placeholder="koshilac7@gmail.com" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Phone</label>
                    <input className="form-input" type="tel" name="phone" value={delivery.phone} onChange={handleDelivery} placeholder="+94 77 123 4567" />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Street Address</label>
                  <input className="form-input" name="address" value={delivery.address} onChange={handleDelivery} placeholder="42 Galle Road" />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">City</label>
                    <input className="form-input" name="city" value={delivery.city} onChange={handleDelivery} placeholder="Colombo 03" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">District</label>
                    <select className="form-input" name="district" value={delivery.district} onChange={handleDelivery}>
                      <option value="">Select district</option>
                      {districts.map((d) => <option key={d}>{d}</option>)}
                    </select>
                  </div>
                </div>
                <button
                  className="btn-primary"
                  style={{ width: "100%", justifyContent: "center", padding: "1rem", marginTop: "1rem" }}
                  onClick={() => setStep(1)}
                  disabled={!delivery.firstName || !delivery.email || !delivery.address}
                >
                  Continue to Payment <ArrowRight size={16} />
                </button>
              </div>
            )}

            {/* STEP 1 — Payment */}
            {step === 1 && (
              <div className="checkout-form fade-up">
                <h2 className="checkout-section-title">Payment</h2>
                <div className="card-preview">
                  <div className="card-chip">💳</div>
                  <div className="card-number-display">
                    {payment.cardNumber || "**** **** **** ****"}
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.6)" }}>
                      {payment.nameOnCard || "YOUR NAME"}
                    </span>
                    <span style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.6)" }}>
                      {payment.expiry || "MM/YY"}
                    </span>
                  </div>
                </div>

                <div className="test-card-hint">
                  Test card: <strong>4242 4242 4242 4242</strong> · Any expiry · Any CVC
                </div>

                <div className="form-group">
                  <label className="form-label">Card Number</label>
                  <input
                    className="form-input"
                    name="cardNumber"
                    value={payment.cardNumber}
                    onChange={(e) => setPayment((p) => ({ ...p, cardNumber: formatCard(e.target.value) }))}
                    placeholder="4242 4242 4242 4242"
                    maxLength={19}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Name on Card</label>
                  <input className="form-input" name="nameOnCard" value={payment.nameOnCard} onChange={handlePayment} placeholder="KAY ZEE" />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Expiry Date</label>
                    <input
                      className="form-input"
                      name="expiry"
                      value={payment.expiry}
                      onChange={(e) => setPayment((p) => ({ ...p, expiry: formatExpiry(e.target.value) }))}
                      placeholder="MM/YY"
                      maxLength={5}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">CVC</label>
                    <input
                      className="form-input"
                      name="cvc"
                      value={payment.cvc}
                      onChange={handlePayment}
                      placeholder="123"
                      maxLength={4}
                      type="password"
                    />
                  </div>
                </div>

                <div style={{ display: "flex", gap: "0.75rem", marginTop: "1rem" }}>
                  <button className="btn-outline" onClick={() => setStep(0)} style={{ padding: "1rem 1.5rem" }}>
                    Back
                  </button>
                  <button
                    className="btn-primary"
                    style={{ flex: 1, justifyContent: "center", padding: "1rem" }}
                    onClick={() => setStep(2)}
                    disabled={!payment.cardNumber || !payment.expiry || !payment.cvc}
                  >
                    Review Order <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2 — Review */}
            {step === 2 && (
              <div className="checkout-form fade-up">
                <h2 className="checkout-section-title">Review Your Order</h2>

                <div className="review-section">
                  <p className="review-label">Delivering to</p>
                  <p>{delivery.firstName} {delivery.lastName}</p>
                  <p style={{ color: "var(--muted)", fontSize: "0.85rem" }}>
                    {delivery.address}, {delivery.city}, {delivery.district}
                  </p>
                  <p style={{ color: "var(--muted)", fontSize: "0.85rem" }}>{delivery.phone}</p>
                </div>

                <div className="review-section">
                  <p className="review-label">Payment</p>
                  <p style={{ fontSize: "0.9rem" }}>
                    Card ending in {payment.cardNumber.slice(-4)}
                  </p>
                </div>

                <div className="review-items">
                  {items.map((item) => (
                    <div key={item.cartKey} className="review-item">
                      <span>{item.name} ({item.color})</span>
                      <span>Rs. {(item.totalPrice * item.qty).toLocaleString()}</span>
                    </div>
                  ))}
                </div>

                <div style={{ display: "flex", gap: "0.75rem", marginTop: "1.5rem" }}>
                  <button className="btn-outline" onClick={() => setStep(1)} style={{ padding: "1rem 1.5rem" }}>
                    Back
                  </button>
                  <button
                    className="btn-primary"
                    style={{ flex: 1, justifyContent: "center", padding: "1rem", fontSize: "0.9rem" }}
                    onClick={simulatePayment}
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <span className="spinner-btn" /> Processing...
                      </>
                    ) : (
                      <>
                        <Lock size={16} /> Place Order · Rs. {totalPrice.toLocaleString()}
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* RIGHT: Order summary */}
          <div className="checkout-right">
            <div className="checkout-summary">
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem", marginBottom: "1rem" }}>
                Order Summary
              </h3>
              {items.map((item) => (
                <div key={item.cartKey} className="summary-row" style={{ padding: "0.6rem 0", borderBottom: "1px solid var(--border-dim)", display: "flex", justifyContent: "space-between" }}>
                  <div>
                    <p style={{ fontSize: "0.85rem" }}>{item.name}</p>
                    <p style={{ color: "var(--muted)", fontSize: "0.72rem" }}>
                      {item.lensName} · {item.color} × {item.qty}
                    </p>
                  </div>
                  <span style={{ fontSize: "0.85rem" }}>Rs. {(item.totalPrice * item.qty).toLocaleString()}</span>
                </div>
              ))}
              <div style={{ display: "flex", justifyContent: "space-between", padding: "0.6rem 0", borderBottom: "1px solid var(--border-dim)", color: "var(--muted)", fontSize: "0.82rem" }}>
                <span>Delivery</span><span style={{ color: "var(--gold)" }}>Free</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", padding: "1rem 0 0" }}>
                <span style={{ fontWeight: 500 }}>Total</span>
                <span className="price-main">Rs. {totalPrice.toLocaleString()}</span>
              </div>
              <div className="security-badges">
                <span>🔒 SSL Encrypted</span>
                <span>✓ Optician Verified</span>
                <span>🚚 Free Delivery</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
