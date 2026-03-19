import React, { useState } from "react";
import DestinationCard from "../components/DestinationCard";
import BookingModal from "../components/BookingModal";
import destinations from "../data/destination";

const Destinations = () => {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(null);

  const handleBook = (item) => {
    setSelected(item);
    setOpen(true);
  };

  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <h2 className="text-4xl font-bold mb-12 text-center">All Destinations</h2>

      <BookingModal open={open} data={selected} onClose={() => setOpen(false)} />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {destinations.map((d, i) => (
          <DestinationCard key={i} {...d} onBook={handleBook} />
        ))}
      </div>
    </section>
  );
};

export default Destinations;
