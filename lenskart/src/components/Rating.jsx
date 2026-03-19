import React from "react";

export default function Rating({ value }) {
  const fullStars = Math.floor(value);
  const halfStar = value % 1 >= 0.5;

  return (
    <div className="flex items-center gap-0.5 text-yellow-400">
      {Array.from({ length: fullStars }).map((_, i) => (
        <span key={i}>★</span>
      ))}
      {halfStar && <span>☆</span>}
      {Array.from({ length: 5 - fullStars - (halfStar ? 1 : 0) }).map((_, i) => (
        <span key={i} className="text-gray-300">★</span>
      ))}
    </div>
  );
}
