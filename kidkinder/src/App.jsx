import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Foooter'

import Home from './pages/Home'
import About from './pages/About'
import Classes from './pages/Classes'
import Gallery from './pages/Gallary'
import Admission from './pages/Admission'
import Contact from './pages/Contact'


function App() {
return (
<div className="min-h-screen flex flex-col bg-yellow-50">
<Navbar />
<main className="flex-grow">
<Routes>
<Route path="/" element={<Home />} />
<Route path="/about" element={<About />} />
<Route path="/classes" element={<Classes />} />
<Route path="/gallery" element={<Gallery />} />
<Route path="/admission" element={<Admission />} />
<Route path="/contact" element={<Contact />} />
</Routes>
</main>
<Footer />
</div>
)
}


export default App