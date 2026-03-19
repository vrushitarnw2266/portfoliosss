import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";


const Navbar = () => {
const [open, setOpen] = useState(false);


return (
<nav className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
<div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
<Link to="/" className="text-2xl font-bold text-blue-600 tracking-wide">
AdventureTrail
</Link>


<div className="hidden md:flex gap-8 text-lg font-medium">
<Link to="/" className="hover:text-blue-600">Home</Link>
<Link to="/destinations" className="hover:text-blue-600">Destinations</Link>
<Link to="/packages" className="hover:text-blue-600">Packages</Link>
<Link to="/about" className="hover:text-blue-600">About</Link>
<Link to="/contact" className="hover:text-blue-600">Contact</Link>
</div>


<div className="md:hidden" onClick={() => setOpen(!open)}>
{open ? <X size={28} /> : <Menu size={28} />}
</div>
</div>


{open && (
<div className="md:hidden bg-white shadow-md px-6 py-4 flex flex-col gap-4">
<Link to="/" onClick={() => setOpen(false)}>Home</Link>
<Link to="/destinations" onClick={() => setOpen(false)}>Destinations</Link>
<Link to="/packages" onClick={() => setOpen(false)}>Packages</Link>
<Link to="/about" onClick={() => setOpen(false)}>About</Link>
<Link to="/contact" onClick={() => setOpen(false)}>Contact</Link>
</div>
)}
</nav>
);
};


export default Navbar;