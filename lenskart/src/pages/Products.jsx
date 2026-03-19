import React, { useMemo, useState } from "react";
import ProductCard from "../components/ProductCard.jsx";
import { loadProducts } from "../data/products.js";

export default function Products() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const products = useMemo(() => {
    let list = loadProducts();
    if (category !== "All") {
      list = list.filter((p) => p.category === category);
    }
    if (search.trim() !== "") {
      list = list.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()));
    }
    return list;
  }, [search, category]);

  const categories = ["All", "Sunglasses", "Eyeglasses", "Sports"];

  return (
    <div className="pt-28 max-w-7xl mx-auto px-4 pb-12">
      <h1 className="text-2xl font-bold mb-4">Products</h1>

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6 items-center">
        <input
          type="text"
          placeholder="Search products..."
          className="px-4 py-2 border rounded-lg w-full sm:w-64"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="px-4 py-2 border rounded-lg"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {/* Products Grid */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((p) => <ProductCard key={p.id} product={p} />)}
        {products.length === 0 && (
          <div className="col-span-full text-center text-gray-500">No products found.</div>
        )}
      </div>
    </div>
  );
}
