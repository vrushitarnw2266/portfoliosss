import React from "react";
import { motion } from "framer-motion";

export default function PackageCard({
  img,
  title,
  days,
  price,
  features = [],
  summary,
  onBook,
}) {
  return (
    <motion.article
      whileHover={{ y: -8, scale: 1.01 }}
      className="rounded-2xl overflow-hidden shadow-lg bg-white flex flex-col"
    >
      {/* Image */}
      <div className="w-full h-52 md:h-44 lg:h-56 overflow-hidden">
        <img
          src={img}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
        />
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="text-xl font-semibold">{title}</h3>
        <p className="text-gray-500 text-sm mt-1">{days} • {price}</p>

        <p className="text-gray-600 mt-3 text-sm flex-1">{summary}</p>

        {/* Features */}
        <div className="flex flex-wrap gap-2 mt-4 text-xs text-gray-600">
          {features.slice(0, 3).map((f, i) => (
            <span key={i} className="px-2 py-1 bg-gray-100 rounded-full">
              {f}
            </span>
          ))}
        </div>

        {/* Buttons */}
        <div className="mt-5 flex items-center justify-between">
          <button
            onClick={() => onBook && onBook({ img, title })}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm shadow hover:brightness-95"
          >
            Book Now
          </button>
          <button className="px-3 py-2 border rounded-md text-sm">
            Details
          </button>
        </div>
      </div>
    </motion.article>
  );
}
