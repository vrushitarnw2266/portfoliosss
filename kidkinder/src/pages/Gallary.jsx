import React from 'react'
import GalleryGrid from '../components/GalleryGrid'


const sample = [
'src/images/images(1).jpg','src/images/images(2).jpg','src/images/images(3).jpg','src/images/images(4).jpg','src/images/images(5).jpg','src/images/images(6).jpg','src/images/images(7).jpg','src/images/images(8).jpg'
]


const Gallery = () => (
<section className="py-16">
<div className="max-w-6xl mx-auto px-6">
<h1 className="text-3xl font-extrabold text-primary">Gallery</h1>
<p className="mt-2 text-gray-600">Moments from our classroom and playtime.</p>
<div className="mt-6">
<GalleryGrid images={sample} />
</div>
</div>
</section>
)


export default Gallery