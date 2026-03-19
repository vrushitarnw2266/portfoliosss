import React, { useContext, useState } from "react";
import { CartContext } from "../context/CartContextValue";
import { useNavigate } from "react-router-dom";
import Toast from "../components/Toast"; // Make sure this file exists

export default function Cart() {
  const { cart, removeFromCart, clearCart, updateQty } = useContext(CartContext);
  const navigate = useNavigate();
  const [toasts, setToasts] = useState([]);

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  // Add toast message
  const addToast = (message, type = "success") => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => removeToast(id), 3000);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const handleCheckout = () => {
    if (cart.length === 0) return;

    clearCart();
    addToast("Checkout successful! Thank you for your purchase.");
    setTimeout(() => navigate("/"), 1500); // Redirect after 1.5s
  };

  return (
    <div className="pt-28 max-w-4xl mx-auto px-4 py-8 relative">
      {/* Toast Container */}
      <div className="fixed top-5 right-5 flex flex-col gap-2 z-50">
        {toasts.map((t) => (
          <Toast key={t.id} message={t.message} type={t.type} onClose={() => removeToast(t.id)} />
        ))}
      </div>

      <h1 className="text-3xl font-bold mb-6 text-gray-800">Your Cart</h1>

      {cart.length === 0 ? (
        <div className="bg-white p-6 rounded-xl shadow text-center text-gray-600 text-lg">
          Your cart is empty
        </div>
      ) : (
        <div className="space-y-4">
          {cart.map((item) => (
            <div
              key={item.id}
              className="bg-white p-4 rounded-xl shadow flex items-center gap-4 hover:shadow-lg transition"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-24 h-24 object-cover rounded-lg"
              />
              <div className="flex-1">
                <div className="text-lg font-semibold text-gray-900">{item.name}</div>
                <div className="flex items-center gap-2 mt-1 text-gray-600">
                  <button
                    onClick={() => updateQty(item.id, item.qty - 1)}
                    className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50"
                    disabled={item.qty === 1}
                  >
                    -
                  </button>
                  <span>{item.qty}</span>
                  <button
                    onClick={() => updateQty(item.id, item.qty + 1)}
                    className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
                  >
                    +
                  </button>
                </div>
              </div>
              <div className="text-right">
                <div className="font-bold text-gray-900">₹{item.price * item.qty}</div>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-sm text-red-600 mt-2 hover:underline"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          <div className="bg-white p-6 rounded-xl shadow text-right">
            <div className="text-2xl font-bold text-gray-900">Total: ₹{total}</div>
            <div className="mt-4 flex justify-end gap-3">
              <button
                onClick={clearCart}
                className="px-4 py-2 border border-gray-400 rounded-lg hover:bg-gray-100 transition"
              >
                Clear
              </button>
              <button
                onClick={handleCheckout}
                className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                Checkout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
