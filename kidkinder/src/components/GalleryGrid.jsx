import React from 'react'


const GalleryGrid = ({images=[]}) => {
return (
<div className="grid grid-cols-2 md:grid-cols-4 gap-4">
{images.map((src, idx)=> (
<div key={idx} className="h-40 overflow-hidden roundy card-shadow bg-white flex items-center justify-center">
<img src={src} alt={`gallery-${idx}`} className="w-full h-full object-cover" />
</div>
))}
</div>
)
}


export default GalleryGrid