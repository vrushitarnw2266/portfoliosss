import { useState } from "react";

const ContactForm = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent!");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 bg-white/80 p-6 rounded-2xl shadow-xl border-2 border-yellow-400"
    >
      <input
        type="text"
        name="name"
        placeholder="Your Name"
        value={form.name}
        onChange={handleChange}
        className="w-full p-3 rounded-xl border-2 border-blue-400 focus:outline-none focus:ring-2 focus:ring-pink-400"
      />

      <input
        type="email"
        name="email"
        placeholder="Your Email"
        value={form.email}
        onChange={handleChange}
        className="w-full p-3 rounded-xl border-2 border-blue-400 focus:outline-none focus:ring-2 focus:ring-pink-400"
      />

      <textarea
        name="message"
        placeholder="Your Message"
        rows="4"
        value={form.message}
        onChange={handleChange}
        className="w-full p-3 rounded-xl border-2 border-blue-400 focus:outline-none focus:ring-2 focus:ring-pink-400"
      />

      <button
        type="submit"
        className="bg-pink-500 text-white px-6 py-3 rounded-xl font-bold hover:bg-pink-600 transition shadow-lg"
      >
        Send Message
      </button>
    </form>
  );
};

export default ContactForm;
