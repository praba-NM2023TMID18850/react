// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './pages/Hero'
import Service from './pages/Service'
import About from './pages/About'
import GalleryPage from "./pages/Gallery";
import Price from "./pages/Price";
import Contact from "./pages/contact";



function App() {
      return (
    <Router>
       <h1 className=' display-4 text-uppercase font-weight-bold  text-4xl  text-center    text-blue-600  drop-shadow-lg text-center'>Jeya Ranjani parlour</h1>
      <Navbar />
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/Hero" element={<Hero />} />
        <Route path="/about" element={<About />} />
        <Route path="/service" element={<Service />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/price" element={<Price />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </Router>
  );
  
}

export default App
