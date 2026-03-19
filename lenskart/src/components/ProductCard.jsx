import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContextValue.jsx";
import Rating from "./Rating.jsx";

export default function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="bg-white rounded-lg shadow p-4 hover:shadow-lg transition">
      <Link to={`/product/${product.id}`}>
        <img src={product.image} alt={product.name} className="w-full h-48 object-cover rounded-md" />
      </Link>
      <div className="mt-3">
        <h3 className="font-semibold">{product.name}</h3>
        <div className="flex items-center justify-between mt-1">
          <span className="text-lg font-bold">₹{product.price}</span>
          <Rating value={product.rating} />
        </div>
        <div className="mt-3 flex items-center justify-between gap-2">
          <Link to={`/product/${product.id}`} className="text-sm text-gray-600">View</Link>
          <button
            onClick={() => addToCart(product)}
            className="ml-auto px-3 py-1 bg-blue-600 text-white rounded text-sm"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
