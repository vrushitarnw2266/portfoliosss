import React from 'react'
import ContactForm from '../components/ContactForm'


const Contact = () => (
<section className="py-16">
<div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-6">
<div>
<h1 className="text-3xl font-extrabold text-primary">Contact Us</h1>
<p className="mt-2 text-gray-600">Reach out for tours, admission info, or general questions.</p>


<div className="mt-6 bg-white roundy card-shadow p-6">
<h3 className="font-bold">Visit us</h3>
<p className="text-gray-600">123 Rainbow Lane, Your City</p>
<p className="mt-4 font-semibold">Phone: +91 99999 99999</p>
</div>
</div>


<div>
<ContactForm />
</div>
</div>
</section>
)


export default Contact