// src/pages/ShopPage.js
import React, { useState, useMemo } from "react";
import { frames } from "../data/products";
import ProductCard from "../components/ProductCard";
import { SlidersHorizontal, X } from "lucide-react";
import "./ShopPage.css";

const categories = ["All", "Aviator", "Round", "Square", "Cat-Eye", "Rimless", "Sport"];
const materials = ["All Materials", "Titanium", "Acetate", "Stainless Steel", "TR-90 Nylon"];

export default function ShopPage() {
  const [category, setCategory] = useState("All");
  const [material, setMaterial] = useState("All Materials");
  const [sort, setSort] = useState("default");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    let list = [...frames];
    if (category !== "All") {
      list = list.filter((f) => f.category === category.toLowerCase().replace("-", "-"));
    }
    if (material !== "All Materials") {
      list = list.filter((f) => f.material === material);
    }
    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    return list;
  }, [category, material, sort]);

  return (
    <main className="page shop-page">
      <div className="container">
        {/* Header */}
        <div className="shop-header">
          <div>
            <p className="section-label">Our Collection</p>
            <h1 className="display-heading" style={{ fontSize: "3rem" }}>All Frames</h1>
          </div>
          <button className="filter-toggle btn-outline" onClick={() => setFiltersOpen(!filtersOpen)}>
            {filtersOpen ? <X size={16} /> : <SlidersHorizontal size={16} />}
            Filters
          </button>
        </div>

        {/* Filters */}
        <div className={`shop-filters ${filtersOpen ? "open" : ""}`}>
          {/* Category pills */}
          <div className="filter-group">
            <p className="filter-label">Style</p>
            <div className="filter-pills">
              {categories.map((c) => (
                <button
                  key={c}
                  className={`filter-pill ${category === c ? "active" : ""}`}
                  onClick={() => setCategory(c)}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {/* Material */}
          <div className="filter-group">
            <p className="filter-label">Material</p>
            <div className="filter-pills">
              {materials.map((m) => (
                <button
                  key={m}
                  className={`filter-pill ${material === m ? "active" : ""}`}
                  onClick={() => setMaterial(m)}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          {/* Sort */}
          <div className="filter-group">
            <p className="filter-label">Sort By</p>
            <select
              className="form-input"
              style={{ width: "auto", minWidth: 180 }}
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="default">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Results count */}
        <p className="shop-count">
          Showing <strong>{filtered.length}</strong> frames
        </p>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="shop-grid">
            {filtered.map((f, i) => (
              <div key={f.id} className="fade-up" style={{ animationDelay: `${i * 0.06}s` }}>
                <ProductCard product={f} />
              </div>
            ))}
          </div>
        ) : (
          <div className="shop-empty">
            <p>No frames match your filters.</p>
            <button className="btn-outline" onClick={() => { setCategory("All"); setMaterial("All Materials"); }}>
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
