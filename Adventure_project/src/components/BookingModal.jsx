import React from "react";
import { motion } from "framer-motion";

export default function BookingModal({ open, onClose, data }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        className="bg-white rounded-2xl p-8 w-[90%] max-w-md shadow-xl"
      >
        <h2 className="text-2xl font-bold mb-3">Book Your Trip</h2>
        <p className="text-gray-600 mb-1"><b>Package:</b> {data?.title}</p>
        <p className="text-gray-600 mb-4"><b>Price:</b> {data?.price}</p>

        {/* Form */}
        <form className="space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full border rounded-lg px-4 py-2"
          />
          <input
            type="email"
            placeholder="Email"
            className="w-full border rounded-lg px-4 py-2"
          />
          <input
            type="text"
            placeholder="Phone Number"
            className="w-full border rounded-lg px-4 py-2"
          />

          <button
            className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:brightness-95"
            type="submit"
          >
            Submit Booking
          </button>
        </form>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="mt-4 w-full py-2 border rounded-lg hover:bg-gray-100"
        >
          Close
        </button>
      </motion.div>
    </div>
  );
}
