import React from 'react'


const Hero = ()=> (
<section className="pt-28 bg-gradient-to-b from-white to-gray-50">
<div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-6 items-center">
<div>
<h1 className="text-4xl font-bold mb-3">Discover Your Perfect Eyewear</h1>
<p className="text-gray-600 mb-6">Premium styles, easy returns and home try-on experience (UI only).</p>
<a href="/products" className="inline-block bg-brand text-white px-5 py-3 rounded-lg">Shop Now</a>
</div>
<div>
<img src="https://i.ibb.co/pf5bPq7/glasses-banner.png" alt="banner" className="w-full max-h-72 object-contain" />
</div>
</div>
</section>
)


export default Hero