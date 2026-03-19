import React, { useState } from "react";
import PackageCard from "../components/PackageCard";
import BookingModal from "../components/BookingModal";
import packages from "../data/package";

const Packages = () => {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(null);

  const handleBook = (item) => {
    setSelected(item);
    setOpen(true);
  };

  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <h2 className="text-4xl font-bold mb-12 text-center">Our Travel Packages</h2>

      <BookingModal open={open} data={selected} onClose={() => setOpen(false)} />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {packages.map((p, i) => (
          <PackageCard key={i} {...p} onBook={handleBook} />
        ))}
      </div>
    </section>
  );
};

export default Packages;
