import React, { useEffect, useState } from "react";

export default function Toast({ message, type = "success", duration = 3000, onClose }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer1 = setTimeout(() => setVisible(false), duration - 300); // start fade out
    const timer2 = setTimeout(onClose, duration); // remove toast after duration
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [duration, onClose]);

  // Tailwind colors based on type
  const bgColor =
    type === "success" ? "bg-green-500" :
    type === "error" ? "bg-red-500" :
    "bg-blue-500";

  return (
    <div
      className={`
        transform transition-all duration-300
        ${visible ? "translate-x-0 opacity-100" : "translate-x-32 opacity-0"}
        ${bgColor} text-white px-6 py-3 rounded-lg shadow-lg
      `}
    >
      {message}
    </div>
  );
}
