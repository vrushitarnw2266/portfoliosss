import React from 'react'


export default function GalleryGrid({images=[]}){
return (
<div className="grid grid-cols-2 md:grid-cols-4 gap-3">
{images.map((src,i)=> (
<img key={i} src={src} className="w-full h-40 object-cover rounded" alt={`gallery-${i}`} />
))}
</div>
)
}