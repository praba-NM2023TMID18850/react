import { Link } from "react-router-dom";

import heroBg from '../assets/hero-bg.jpg'; // adjust path if needed

function Hero() {
  return (
    <section
      style={{
        backgroundImage: `url(${heroBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center 40%', 
        height: '100vh',
        width: '100vw',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        textAlign: 'center',
      }}
    >
      {/* Overlay */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          zIndex: 1,
        }}
      />

      {/* Content */}
      <div style={{ zIndex: 2, padding: '20px' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '20px', fontWeight: 'bold' }}>
          Welcome to Our Beauty Parlour
        </h1>
        <p style={{ fontSize: '1.25rem', maxWidth: '700px', margin: '0 auto', padding:'20px' }}>
          Experience a world of relaxation, beauty, and style with our expert team of professionals.
        </p>
       
        <Link to="/contact">
        <button style={{ padding: "10px 20px", background: "pink", border: "none", borderRadius: "5px"   }}>
          Book Now
        </button>
      </Link>
     
      </div>
    </section>
  );
}

export default Hero;


