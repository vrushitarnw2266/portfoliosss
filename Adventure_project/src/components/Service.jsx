import React from 'react'


export default function Services(){
const items = [
{title:'Custom Itineraries', desc:'Tailor-made trips to match your style.'},
{title:'Local Guides', desc:'Experienced local guides for authentic experiences.'},
{title:'Safety & Support', desc:'24/7 support and safety-first approach.'}
]
return (
<section className="py-12">
<div className="max-w-7xl mx-auto px-6">
<h3 className="text-2xl font-bold mb-6">Our Services</h3>
<div className="grid md:grid-cols-3 gap-6">
{items.map((it,idx)=> (
<div key={idx} className="bg-white rounded-xl p-6 shadow">
<h4 className="font-semibold">{it.title}</h4>
<p className="text-gray-600 mt-2">{it.desc}</p>
</div>
))}
</div>
</div>
</section>
)
}