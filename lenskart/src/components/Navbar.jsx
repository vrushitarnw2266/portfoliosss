import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContextValue.jsx";

export default function Navbar() {
  const { cart } = useContext(CartContext);

  return (
    <nav className="bg-white shadow fixed top-0 w-full z-20">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-xl font-bold text-blue-600">Lenskart</Link>
        <div className="flex items-center gap-6">
          <Link to="/products" className="hover:text-blue-600">Products</Link>
          <Link to="/cart" className="relative hover:text-blue-600">
            Cart
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {cart.length}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
}
