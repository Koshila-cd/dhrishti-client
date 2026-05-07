// src/components/ProductCard.js
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, ShoppingBag } from "lucide-react";
import { FrameSVG } from "./FrameSVG";
import { colorMap } from "../data/products";
import "./ProductCard.css";

export default function ProductCard({ product }) {
  const [activeColor, setActiveColor] = useState(product.colors[0]);

  return (
    <div className="product-card">
      {product.badge && <span className="product-badge tag">{product.badge}</span>}

      <Link to={`/product/${product.id}`} className="product-visual">
        {/* Gradient bg based on category */}
        <div className="product-frame-bg" />
        <FrameSVG
          shape={product.arShape}
          color={colorMap[activeColor] || activeColor}
          size={200}
          style={{ filter: "drop-shadow(0 4px 20px rgba(212,175,55,0.15))" }}
        />
        <div className="product-hover-overlay">
          <Eye size={18} /> Quick View
        </div>
      </Link>

      <div className="product-info">
        <div className="product-colors">
          {product.colors.map((c) => (
            <button
              key={c}
              className={`color-dot ${activeColor === c ? "active" : ""}`}
              style={{ background: colorMap[c] || c }}
              onClick={() => setActiveColor(c)}
              title={c}
            />
          ))}
        </div>

        <div className="product-meta">
          <div>
            <h3 className="product-name">{product.name}</h3>
            <p className="product-material">{product.material}</p>
          </div>
          <div className="product-price">
            <span className="price-main">Rs. {product.price.toLocaleString()}</span>
            {product.originalPrice && (
              <span className="price-original">Rs. {product.originalPrice.toLocaleString()}</span>
            )}
          </div>
        </div>

        <div className="product-actions">
          <Link to={`/product/${product.id}`} className="btn-primary" style={{ flex: 1, justifyContent: "center", fontSize: "0.75rem", padding: "0.65rem 1rem" }}>
            <ShoppingBag size={14} /> Configure
          </Link>
          <Link to="/try-on" className="btn-outline" style={{ padding: "0.65rem 1rem", fontSize: "0.75rem" }}>
            <Eye size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
}
