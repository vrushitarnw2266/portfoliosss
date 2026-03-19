import React, { useMemo, useContext } from "react";
import { useParams } from "react-router-dom";
import { loadProducts } from "../data/products.js";
import { CartContext } from "../context/CartContextValue.jsx";

export default function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useContext(CartContext);

  const product = useMemo(() => {
    const products = loadProducts();
    return products.find((x) => String(x.id) === String(id));
  }, [id]);

  if (!product) return <div className="pt-28 p-4">Product not found</div>;

  return (
    <div className="pt-28 max-w-5xl mx-auto px-4 py-8">
      <div className="grid md:grid-cols-2 gap-8 bg-white p-6 rounded shadow">
        <img src={product.image} alt={product.name} className="w-full h-96 object-cover rounded" />
        <div>
          <h1 className="text-2xl font-bold">{product.name}</h1>
          <p className="text-gray-600 my-3">{product.description}</p>
          <div className="text-2xl font-bold mb-4">₹{product.price}</div>
          <div className="flex gap-3">
            <button onClick={() => addToCart(product)} className="bg-blue-600 text-white px-4 py-2 rounded">
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
