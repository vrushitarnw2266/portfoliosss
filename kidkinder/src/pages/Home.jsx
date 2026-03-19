import React from 'react'
import Hero from '../components/Hero'
import Features from '../components/Features'
import { motion } from 'framer-motion'


const Home = () => {
return (
<div>
<Hero />
<Features />


<section className="py-12">
<div className="max-w-6xl mx-auto px-6">
<h2 className="text-3xl font-bold text-primary">Our Programs</h2>
<div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
<motion.div whileHover={{y:-6}} className="p-6 bg-white roundy card-shadow">
<h3 className="font-bold text-xl">Playgroup</h3>
<p className="mt-2 text-gray-600">A gentle introduction to group activities for ages 2–3.</p>
</motion.div>
<motion.div whileHover={{y:-6}} className="p-6 bg-white roundy card-shadow">
<h3 className="font-bold text-xl">Nursery</h3>
<p className="mt-2 text-gray-600">Engaging learning through sensory play for ages 3–4.</p>
</motion.div>
<motion.div whileHover={{y:-6}} className="p-6 bg-white roundy card-shadow">
<h3 className="font-bold text-xl">Kindergarten</h3>
<p className="mt-2 text-gray-600">Early literacy and foundational skills for ages 4–6.</p>
</motion.div>
</div>
</div>
</section>


<section className="py-12 bg-gradient-to-r from-white to-white/90">
<div className="max-w-6xl mx-auto px-6">
<h2 className="text-3xl font-bold text-primary">Meet our teachers</h2>
<div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
<div className="p-4 bg-white roundy card-shadow text-center">Teacher 1</div>
<div className="p-4 bg-white roundy card-shadow text-center">Teacher 2</div>
<div className="p-4 bg-white roundy card-shadow text-center">Teacher 3</div>
</div>
</div>
</section>


</div>
)
}


export default Home