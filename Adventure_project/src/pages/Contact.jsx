import React from "react";


const Contact = () => {
return (
<section className="max-w-3xl mx-auto px-6 py-20">
<h2 className="text-4xl font-bold mb-8 text-center">Contact Us</h2>


<form className="grid grid-cols-1 gap-6 bg-white p-10 shadow-md rounded-xl">
<input type="text" placeholder="Your Name" className="border p-3 rounded" />
<input type="email" placeholder="Your Email" className="border p-3 rounded" />
<textarea placeholder="Message" className="border p-3 rounded h-32"></textarea>
<button className="bg-blue-600 text-white py-3 rounded-lg text-lg hover:bg-blue-700">
Send Message
</button>
</form>
</section>
);
};


export default Contact;