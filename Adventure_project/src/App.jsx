import React from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Destinations from "./pages/Destination";
import Packages from "./pages/Package";
import Contact from "./pages/Contact";
import DestinationDetails from "./pages/DestinationDetails";
import { BrowserRouter as Router, Routes, Route} from "react-router-dom";


const App = () => {
return (
<div className="bg-white text-gray-800">
<Navbar />


<Routes>
<Route path="/" element={<Home />} />
<Route path="/about" element={<About />} />
<Route path="/destinations" element={<Destinations />} />
<Route path="/packages" element={<Packages />} />
<Route path="/contact" element={<Contact />} />
 <Route path="/destination" element={<DestinationDetails />} />
</Routes>


<Footer />
</div>
);
};


export default App;