import React from "react";
import Hero from "../components/Hero";
import DestinationCard from "../components/DestinationCard";
import destinations from "../data/destination";


const Home = () => {
return (
<>
<Hero />


<section className="max-w-7xl mx-auto px-6 py-20">
<h2 className="text-4xl font-bold mb-12 text-center">Top Destinations</h2>


<div className="grid grid-cols-1 md:grid-cols-3 gap-10">
{destinations.map((d, i) => (
<DestinationCard key={i} img={d.img} title={d.title} location={d.location} />
))}
</div>
</section>
</>
);
};


export default Home;