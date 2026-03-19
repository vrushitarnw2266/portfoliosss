import React from 'react'


export default function TestimonialCard({ t }){
return (
<div className="p-6 bg-white rounded-xl shadow-sm border">
<div className="text-2xl leading-none text-gray-300">“</div>
<p className="mt-2 text-gray-700 italic">{t.text}</p>
<div className="mt-4 font-semibold">{t.name} <span className="text-sm text-gray-500">— {t.city}</span></div>
</div>
)
}