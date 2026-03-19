import React from 'react'


const About = () => {
return (
<section className="py-16 bg-white">
<div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-8 items-center">
<div>
<h2 className="text-3xl font-extrabold text-primary">Our Mission & Vision</h2>
<p className="mt-4 text-gray-700">At MiniSchool our mission is to spark curiosity and confidence through playful, child-centred learning. We create a safe, nurturing environment where every child can explore and discover.</p>


<ul className="mt-6 space-y-3">
<li className="flex items-start gap-3">
<span className="text-2xl">🌈</span>
<div>
<h4 className="font-bold">Play-based learning</h4>
<p className="text-gray-600">Hands-on activities that boost creativity and social skills.</p>
</div>
</li>
<li className="flex items-start gap-3">
<span className="text-2xl">🛡️</span>
<div>
<h4 className="font-bold">Safety first</h4>
<p className="text-gray-600">Trained staff, secure facilities, and clear communication with parents.</p>
</div>
</li>
</ul>
</div>


<div className="bg-dots roundy p-6">
<div className="rounded-2xl overflow-hidden">
<img src="/about-kids.jpg" alt="kids playing" className="w-full h-64 object-cover" />
</div>
</div>
</div>
</section>
)
}


export default About