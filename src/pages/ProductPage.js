// src/pages/ProductPage.js
import React, { useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ShoppingBag, Eye, Upload, Check, ChevronDown, ChevronUp, Camera } from "lucide-react";
import toast from "react-hot-toast";
import { frames, lensOptions, colorMap } from "../data/products";
import { FrameSVG } from "../components/FrameSVG";
import { useCart } from "../context/CartContext";
import "./ProductPage.css";

export default function ProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const fileRef = useRef();

  const product = frames.find((f) => f.id === parseInt(id));
  if (!product) return <div className="page" style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>Frame not found.</div>;

  const [activeColor, setActiveColor] = useState(product.colors[0]);
  const [selectedLens, setSelectedLens] = useState(null);
  const [prescriptionMode, setPrescriptionMode] = useState("upload"); // upload | manual
  const [rxFile, setRxFile] = useState(null);
  const [rxFilePreview, setRxFilePreview] = useState(null);
  const [rxManual, setRxManual] = useState({ sph_r: "", cyl_r: "", axis_r: "", sph_l: "", cyl_l: "", axis_l: "", pd: "" });
  const [accordionOpen, setAccordionOpen] = useState("lens");

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setRxFile(file);
    const reader = new FileReader();
    reader.onload = (ev) => setRxFilePreview(ev.target.result);
    reader.readAsDataURL(file);
  };

  const handleAddToCart = () => {
    if (!selectedLens) {
      toast.error("Please select a lens type");
      return;
    }
    const lensObj = lensOptions.find((l) => l.id === selectedLens);
    const totalPrice = product.price + lensObj.price;

    addItem({
      id: product.id,
      name: product.name,
      color: activeColor,
      lensType: selectedLens,
      lensName: lensObj.name,
      framePrice: product.price,
      lensPrice: lensObj.price,
      totalPrice,
      arShape: product.arShape,
      prescription: prescriptionMode === "manual" ? rxManual : (rxFile ? rxFile.name : null),
    });

    toast.success(`${product.name} added to cart! 🎉`);
  };

  return (
    <main className="page product-page">
      <div className="container product-layout">
        {/* LEFT — Frame visual */}
        <div className="product-left">
          <div className="product-display">
            <FrameSVG
              shape={product.arShape}
              color={colorMap[activeColor] || "#888"}
              size={320}
              style={{ filter: "drop-shadow(0 0 40px rgba(212,175,55,0.18))" }}
            />
          </div>

          {/* Color selector */}
          <div className="color-selector">
            {product.colors.map((c) => (
              <button
                key={c}
                className={`color-swatch ${activeColor === c ? "active" : ""}`}
                style={{ background: colorMap[c] || c }}
                onClick={() => setActiveColor(c)}
                title={c}
              />
            ))}
          </div>
          <p style={{ textAlign: "center", color: "var(--muted)", fontSize: "0.78rem", textTransform: "capitalize" }}>
            {activeColor}
          </p>

          {/* AR Try-On CTA */}
          <button
            className="ar-try-btn"
            onClick={() => navigate("/try-on")}
          >
            <Camera size={16} />
            Try On with AR Camera
          </button>
        </div>

        {/* RIGHT — Details */}
        <div className="product-right">
          <div className="product-right-header">
            {product.badge && <span className="tag">{product.badge}</span>}
            <h1 className="display-heading" style={{ fontSize: "2.6rem", margin: "0.7rem 0 0.3rem" }}>
              {product.name}
            </h1>
            <p style={{ color: "var(--muted)", fontSize: "0.82rem", letterSpacing: "0.06em" }}>
              {product.material} · Lens width {product.lensWidth}mm
            </p>
            <div style={{ display: "flex", alignItems: "baseline", gap: "0.75rem", margin: "1.2rem 0" }}>
              <span className="price-main" style={{ fontSize: "2rem" }}>
                Rs. {product.price.toLocaleString()}
              </span>
              {product.originalPrice && (
                <span className="price-original">Rs. {product.originalPrice.toLocaleString()}</span>
              )}
              <span style={{ fontSize: "0.75rem", color: "var(--muted)" }}>frame only</span>
            </div>
            <p style={{ color: "var(--ivory-dim)", lineHeight: 1.7, fontSize: "0.9rem" }}>
              {product.description}
            </p>
          </div>

          {/* ACCORDION: Lens Selection */}
          <div className="accordion">
            <button className="accordion-header" onClick={() => setAccordionOpen(accordionOpen === "lens" ? "" : "lens")}>
              <span>1. Select Lens Type</span>
              {selectedLens && <span className="accordion-check"><Check size={14} /></span>}
              {accordionOpen === "lens" ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </button>
            {accordionOpen === "lens" && (
              <div className="accordion-body">
                <div className="lens-grid">
                  {lensOptions.map((lens) => (
                    <button
                      key={lens.id}
                      className={`lens-option ${selectedLens === lens.id ? "active" : ""}`}
                      onClick={() => setSelectedLens(lens.id)}
                    >
                      <span className="lens-icon">{lens.icon}</span>
                      <div>
                        <p className="lens-name">{lens.name}</p>
                        <p className="lens-desc">{lens.description}</p>
                        <p className="lens-price">+ Rs. {lens.price.toLocaleString()}</p>
                      </div>
                      {selectedLens === lens.id && (
                        <div className="lens-check"><Check size={14} /></div>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* ACCORDION: Prescription */}
          <div className="accordion">
            <button className="accordion-header" onClick={() => setAccordionOpen(accordionOpen === "rx" ? "" : "rx")}>
              <span>2. Add Prescription</span>
              {(rxFile || rxManual.sph_r) && <span className="accordion-check"><Check size={14} /></span>}
              {accordionOpen === "rx" ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </button>
            {accordionOpen === "rx" && (
              <div className="accordion-body">
                {/* Mode toggle */}
                <div className="rx-mode-toggle">
                  <button
                    className={`rx-mode-btn ${prescriptionMode === "upload" ? "active" : ""}`}
                    onClick={() => setPrescriptionMode("upload")}
                  >
                    <Upload size={14} /> Upload Photo
                  </button>
                  <button
                    className={`rx-mode-btn ${prescriptionMode === "manual" ? "active" : ""}`}
                    onClick={() => setPrescriptionMode("manual")}
                  >
                    ✏️ Enter Manually
                  </button>
                </div>

                {prescriptionMode === "upload" ? (
                  <div>
                    <input
                      type="file"
                      ref={fileRef}
                      accept="image/*,.pdf"
                      style={{ display: "none" }}
                      onChange={handleFileChange}
                    />
                    <div
                      className={`rx-upload-zone ${rxFilePreview ? "has-file" : ""}`}
                      onClick={() => fileRef.current.click()}
                    >
                      {rxFilePreview ? (
                        <>
                          <img src={rxFilePreview} alt="Prescription" className="rx-preview-img" />
                          <p style={{ color: "var(--gold)", fontSize: "0.78rem", marginTop: "0.5rem" }}>
                            <Check size={12} /> {rxFile.name}
                          </p>
                          <p style={{ color: "var(--muted)", fontSize: "0.7rem" }}>Click to change</p>
                        </>
                      ) : (
                        <>
                          <Upload size={32} color="var(--muted)" />
                          <p style={{ marginTop: "0.75rem", color: "var(--ivory-dim)" }}>
                            Click to upload prescription photo
                          </p>
                          <p style={{ color: "var(--muted)", fontSize: "0.75rem", marginTop: "0.3rem" }}>
                            JPG, PNG, PDF — max 10MB
                          </p>
                          <p style={{ color: "var(--muted)", fontSize: "0.72rem", marginTop: "0.5rem", padding: "0.4rem 0.8rem", background: "var(--gold-dim)", borderRadius: 4 }}>
                            Our opticians will verify within 24 hours
                          </p>
                        </>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="rx-manual">
                    <div className="rx-eyes-grid">
                      {["r", "l"].map((eye) => (
                        <div key={eye} className="rx-eye-col">
                          <p className="rx-eye-label">{eye === "r" ? "Right Eye (OD)" : "Left Eye (OS)"}</p>
                          {["sph", "cyl", "axis"].map((field) => (
                            <div className="form-group" key={field}>
                              <label className="form-label">{field.toUpperCase()}</label>
                              <input
                                type="number"
                                className="form-input"
                                placeholder={field === "axis" ? "0–180" : "+0.00"}
                                step={field === "axis" ? 1 : 0.25}
                                value={rxManual[`${field}_${eye}`]}
                                onChange={(e) => setRxManual((p) => ({ ...p, [`${field}_${eye}`]: e.target.value }))}
                              />
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>
                    <div className="form-group">
                      <label className="form-label">PD (Pupillary Distance)</label>
                      <input
                        type="number"
                        className="form-input"
                        placeholder="e.g. 63"
                        value={rxManual.pd}
                        onChange={(e) => setRxManual((p) => ({ ...p, pd: e.target.value }))}
                      />
                    </div>
                    <p style={{ color: "var(--muted)", fontSize: "0.72rem" }}>
                      All values will be verified by our opticians before your order is dispatched.
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Price summary */}
          {selectedLens && (
            <div className="price-summary">
              <div className="price-row">
                <span>Frame</span>
                <span>Rs. {product.price.toLocaleString()}</span>
              </div>
              <div className="price-row">
                <span>Lens ({lensOptions.find(l => l.id === selectedLens)?.name})</span>
                <span>Rs. {lensOptions.find(l => l.id === selectedLens)?.price.toLocaleString()}</span>
              </div>
              <div className="price-row price-total">
                <span>Total</span>
                <span className="price-main">
                  Rs. {(product.price + (lensOptions.find(l => l.id === selectedLens)?.price || 0)).toLocaleString()}
                </span>
              </div>
            </div>
          )}

          {/* Add to Cart */}
          <button
            className="btn-primary add-to-cart-btn"
            onClick={handleAddToCart}
            disabled={!selectedLens}
          >
            <ShoppingBag size={18} />
            {selectedLens ? "Add to Cart" : "Select a Lens to Continue"}
          </button>

          <div style={{ display: "flex", gap: "1rem", marginTop: "0.75rem" }}>
            <button className="btn-outline" style={{ flex: 1, justifyContent: "center", fontSize: "0.8rem" }} onClick={() => navigate("/try-on")}>
              <Eye size={14} /> AR Try-On
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
