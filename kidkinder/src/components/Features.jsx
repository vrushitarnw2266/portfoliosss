import React from 'react'


const Features = () => {
const list = [
{ title: 'Play & Learn', desc: 'Hands-on activities that build curiosity and motor skills.' },
{ title: 'Safe Environment', desc: 'Child-safe facilities and trained staff.' },
{ title: 'Creative Activities', desc: 'Art, music, and storytelling sessions.' },
]


return (
<section className="py-12 bg-gradient-to-b from-pink-100 via-yellow-50 to-blue-100">
<div className="max-w-6xl mx-auto px-6 text-center ">
<h2 className="text-3xl font-bold text-primary">Why parents choose us</h2>
<div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
{list.map((f, i)=> (
<div key={i} className="p-6 bg-white roundy card-shadow text-left ">
<h3 className="font-bold text-xl text-primary">{f.title}</h3>
<p className="mt-2 text-gray-600">{f.desc}</p>
</div>
))}
</div>
</div>
</section>
)
}


export default Features