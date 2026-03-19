import React from "react";
import { motion } from "framer-motion";

export default function DestinationCard({
  img,
  title,
  location,
  duration,
  price,
  highlights = [],
  summary,
  onBook,
}) {
  return (
    <motion.article
      whileHover={{ y: -8, scale: 1.01 }}
      className="rounded-2xl overflow-hidden shadow-lg bg-white relative flex flex-col"
    >
      {/* Image */}
      <div className="w-full h-52 md:h-44 lg:h-56 overflow-hidden">
        <img
          src={img}
          alt={title}
          className="w-full h-full object-cover transform transition-transform duration-500 hover:scale-105"
          loading="lazy"
        />
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col">
        {/* Title + Price */}
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-lg md:text-xl font-semibold">{title}</h3>
            <div className="text-sm text-gray-500 mt-1">
              {location} • {duration}
            </div>
          </div>

          <div className="ml-auto text-right">
            <div className="inline-block px-3 py-1 rounded-full bg-white/80 backdrop-blur text-sm font-semibold">
              {price}
            </div>
          </div>
        </div>

        {/* Summary */}
        <p className="text-gray-600 mt-3 text-sm flex-1">{summary}</p>

        {/* Buttons + Highlights */}
        <div className="mt-4 flex items-center justify-between gap-3">
          <div className="flex gap-2 text-xs text-gray-600 flex-wrap">
            {highlights.slice(0, 3).map((h, i) => (
              <span key={i} className="px-2 py-1 bg-gray-100 rounded-full">
                {h}
              </span>
            ))}
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => onBook && onBook({ img, title, location })}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm shadow hover:brightness-95"
            >
              Book
            </button>
            <button className="px-3 py-2 border rounded-md text-sm">
              Details
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
