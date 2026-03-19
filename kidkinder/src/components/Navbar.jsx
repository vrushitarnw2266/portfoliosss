import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import Logo from './Logo'
import { motion } from 'framer-motion'


const links = [
{ to: '/', label: 'Home' },
{ to: '/about', label: 'About' },
{ to: '/classes', label: 'Classes' },
{ to: '/gallery', label: 'Gallery' },
{ to: '/admission', label: 'Admission' },
{ to: '/contact', label: 'Contact' },
]


const Navbar = () => {
return (
<nav className="w-full bg-gradient-to-r from-sky-300 via-sunshine to-primary p-4  top-0 z-40 shadow-md">
<div className="max-w-6xl mx-auto flex items-center justify-between">
<Link to="/" className="flex items-center gap-3">
<Logo />
<div className="text-white font-extrabold text-xl">MiniSchool</div>
</Link>


<div className="hidden md:flex items-center gap-6">
{links.map((l) => (
<NavLink key={l.to} to={l.to} className={({isActive})=> `text-gray-500 font-semibold  px-3 py-2 roundy ${isActive? 'bg-white/25' : 'hover:bg-white/20'}`}>
{l.label}
</NavLink>
))}
</div>


<div className="md:hidden">
<MobileMenu />
</div>
</div>
</nav>
)
}


const MobileMenu = () => {
const [open, setOpen] = React.useState(false)
return (
<div className="relative">
<button onClick={()=>setOpen(!open)} className="bg-white/20 text-white px-3 py-2 roundy">Menu</button>
{open && (
<motion.div initial={{opacity:0,y:-8}} animate={{opacity:1,y:0}} className="absolute right-0 mt-2 bg-white/90 rounded-lg p-3 shadow-lg text-gray-800">
{links.map((l)=> (
<Link key={l.to} to={l.to} className="block py-2 px-3 hover:bg-gray-100 roundy" onClick={()=>setOpen(false)}>{l.label}</Link>
))}
</motion.div>
)}
</div>
)
}


export default Navbar