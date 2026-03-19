import React from "react";
import { useParams } from "react-router-dom";
import destinations from "../data/destination";

export default function DestinationDetails() {
  const { id } = useParams();
  const data = destinations.find((d) => d.id === Number(id));

  if (!data) {
    return <div className="text-center py-20 text-xl">Destination not found</div>;
  }

  return (
    <section className="max-w-5xl mx-auto px-6 py-16">
      {/* Banner */}
      <div className="w-full h-72 rounded-2xl overflow-hidden shadow">
        <img
          src={data.img}
          alt={data.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Title */}
      <h1 className="text-4xl font-bold mt-8">{data.title}</h1>
      <p className="text-gray-500 mt-1">
        {data.location} • {data.duration}
      </p>

      <p className="text-blue-600 font-bold text-xl mt-2">{data.price}</p>

      {/* Summary */}
      <p className="mt-6 text-gray-700 leading-relaxed text-lg">
        {data.summary}
      </p>

      {/* Highlights */}
      <div className="mt-10">
        <h2 className="text-2xl font-bold mb-4">Highlights</h2>
        <div className="flex flex-wrap gap-3">
          {data.highlights.map((h, i) => (
            <span
              key={i}
              className="px-3 py-2 bg-gray-100 rounded-xl text-gray-600"
            >
              {h}
            </span>
          ))}
        </div>
      </div>

      {/* Booking Button */}
      <button className="mt-10 px-6 py-3 bg-blue-600 text-white rounded-xl shadow hover:brightness-95">
        Book This Trip
      </button>
    </section>
  );
}
