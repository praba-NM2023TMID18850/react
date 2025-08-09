import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faScissors,
  faWandMagicSparkles,
  faRing,
  faHandSparkles,
  faBath,
  faEye,
  faDroplet,
  faSpa,
} from '@fortawesome/free-solid-svg-icons'; // Use existing close alternatives if some aren't available

const services = [
  {
    icon: faScissors,
    title: "Hair Styling",
    description: "Trendy cuts, hair coloring, smoothing & bridal hairdos customized just for you.",
  },
  {
    icon: faWandMagicSparkles, // Use faWandMagicSparkles if faSparkles doesn't exist
    title: "Facials & Skin Care",
    description: "Relaxing facials, tan removal, acne treatment, and glow-boosting skin therapy.",
  },
  {
    icon: faRing,
    title: "Bridal Makeup",
    description: "Exclusive bridal packages including trial sessions, makeup, saree draping & more.",
  },
  {
    icon: faHandSparkles,
    title: "Manicure",
    description: "A manicure is a beauty treatment for the hands and fingernails.",
  },
  {
    icon: faBath,
    title: "Pedicure",
    description: "A pedicure is a cosmetic treatment for the feet and toenails.",
  },
  {
    icon: faEye,
    title: "Threading",
    description: "Precise eyebrow shaping and full-body waxing services with hygienic products.",
  },
  {
    icon: faDroplet,
    title: "Waxing",
    description: "Precise full-body waxing services with hygienic products.",
  },
  {
    icon: faSpa,
    title: "Hair Spa",
    description: "Repair damaged hair and restore strength with our deep-conditioning spa treatments.",
  },
];

const Service: React.FC = () => {
  return (
    <section id="services" style={{ padding: '60px 20px', backgroundColor: '#fff0f5' }}>
      <h2 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '40px', color: '#c2185b' }}>
        Our Services
      </h2>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '30px',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        {services.map((service, index) => (
          <div key={index} style={{
            backgroundColor: 'white',
            padding: '20px',
            borderRadius: '12px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
            transition: 'transform 0.3s ease',
          }}>
            <div style={{ marginBottom: '15px', color: '#c2185b' }}>
              <FontAwesomeIcon icon={service.icon} size="2x" />
            </div>
            <h3 style={{ color: '#d81b60', marginBottom: '10px' }}>{service.title}</h3>
            <p style={{ lineHeight: '1.6' }}>{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Service;
