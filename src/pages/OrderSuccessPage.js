// src/pages/OrderSuccessPage.js
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle, Package, Clock, Mail } from "lucide-react";
import "./OrderSuccessPage.css";

export default function OrderSuccessPage() {
  const [orderId] = useState(() => "DRS-" + Math.random().toString(36).slice(2, 8).toUpperCase());
  const [show, setShow] = useState(false);

  useEffect(() => {
    setTimeout(() => setShow(true), 100);
  }, []);

  return (
    <main className="page success-page">
      <div className={`success-container ${show ? "show" : ""}`}>
        <div className="success-icon-wrap">
          <CheckCircle size={64} color="#D4AF37" strokeWidth={1.5} />
        </div>

        <h1 className="display-heading success-heading">Order Placed!</h1>
        <p className="success-sub">
          Thank you for choosing Drishti. Your order has been confirmed and our opticians are reviewing your prescription.
        </p>

        <div className="success-order-id">
          Order ID: <strong>{orderId}</strong>
        </div>

        <div className="success-timeline">
          {[
            { icon: <CheckCircle size={20} />, title: "Order Confirmed", desc: "Your order is confirmed", done: true },
            { icon: <Mail size={20} />, title: "Optician Review", desc: "Prescription verified within 24 hours", done: false },
            { icon: <Package size={20} />, title: "Crafted & Dispatched", desc: "Your lenses are precision cut", done: false },
            { icon: <Clock size={20} />, title: "Delivered", desc: "Arrives within 48 hours island-wide", done: false },
          ].map((step, i) => (
            <div key={i} className={`timeline-item ${step.done ? "done" : ""}`}>
              <div className="timeline-dot">{step.icon}</div>
              <div className="timeline-content">
                <p className="timeline-title">{step.title}</p>
                <p className="timeline-desc">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="success-actions">
          <Link to="/shop" className="btn-primary">Continue Shopping</Link>
          <Link to="/" className="btn-outline">Back to Home</Link>
        </div>
      </div>
    </main>
  );
}
