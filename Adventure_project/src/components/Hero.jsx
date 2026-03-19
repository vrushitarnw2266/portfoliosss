import React from "react";
import { motion } from "framer-motion";


const Hero = () => {
return (
<section
className="h-screen bg-cover bg-center flex flex-col justify-center items-center text-white"
style={{ backgroundImage: "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e')" }}
>
<motion.h1
initial={{ opacity: 0, y: -40 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 1 }}
className="text-5xl md:text-7xl font-bold drop-shadow-lg text-center"
>
Explore The Unseen
</motion.h1>


<motion.p
initial={{ opacity: 0 }}
animate={{ opacity: 1 }}
transition={{ delay: 0.8, duration: 1 }}
className="mt-6 text-lg md:text-2xl max-w-2xl text-center drop-shadow-lg"
>
Your adventure begins here — mountains, oceans, forests, deserts. Choose your next escape.
</motion.p>
</section>
);
};


export default Hero;