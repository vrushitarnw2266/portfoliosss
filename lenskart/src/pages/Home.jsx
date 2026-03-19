import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="pt-28 max-w-7xl mx-auto px-4 py-12 text-center">
      <h1 className="text-4xl font-bold mb-4">Welcome to Lenskart Clone</h1>
      <p className="text-gray-600 mb-6">Shop stylish glasses and sunglasses online</p>
      <Link
        to="/products"
        className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
      >
        Shop Now
      </Link>
    </div>
  );
}
