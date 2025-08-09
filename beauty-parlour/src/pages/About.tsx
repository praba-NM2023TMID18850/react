
import aboutImg from '../assets/about.jpg'


function About() {
  return (
    <section
      id="about"
      style={{
        backgroundColor: '#ffe4f2',
        padding: '80px 40px',
      }}
    >
      <h2 style={{ textAlign: 'center', fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '50px' }}>
        About Us
      </h2>

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          maxWidth: '1200px',
          margin: '0 auto',
        }}
      >
        {/* Left Text */}
        <div style={{ flex: '1 1 500px', paddingRight: '30px' }}>
          <p style={{ fontSize: '1.2rem', lineHeight: '1.7', marginBottom: '20px' }}>
            Welcome to <strong>Ranjani Saloon</strong>, where beauty meets elegance.
            We specialize in personalized hair, skin, and makeup services delivered by our highly experienced team.
            With years of experience, we make sure you walk out glowing with confidence and satisfaction.
          </p>

          {/* Why Choose Us */}
      <div style={{ marginTop: '40px' }}>
        <h3 style={{ fontSize: '1.8rem', marginBottom: '15px' }}>Why Choose Us?</h3>
        <ul style={{ listStyleType: 'none', padding: 0, fontSize: '1.1rem', lineHeight: '1.8' }}>
          <li>✨ Professional and Friendly Staff</li>
          <li>✨ High-Quality Products and Services</li>
          <li>✨ Affordable Pricing</li>
          <li>✨ Relaxing and Hygienic Environment</li>
        </ul>
      </div>
        </div>

        {/* Right Image */}
        <div style={{ flex: '1 1 400px', textAlign: 'center' }}>
          <img
  src={aboutImg}
  alt="Beauty Parlour"
  style={{
    width: '100%',
    maxWidth: '400px',
    borderRadius: '20px',
    boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
  }}
/>
        </div>
      </div>
    </section>
  );
}

export default About;
