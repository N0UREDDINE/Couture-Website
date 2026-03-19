import './About.css';

const About = () => {
  return (
    <div className="about-page">
      
      {/* Hero */}
      <div className="about-hero">
         <div className="about-hero-overlay"></div>
         <div className="about-hero-content container text-center">
            <h1>Our Story</h1>
            <p>Preserving Moroccan heritage through modern elegance.</p>
         </div>
      </div>

      <div className="container section">
        
        {/* Story Section */}
        <div className="grid grid-cols-2 about-section">
          <div className="about-text">
            <h2>The Heart of Maison Caftan</h2>
            <p>Founded with a passion for traditional Moroccan textiles and tailoring, Maison Caftan represents the zenith of artisanal craftsmanship. Our journey began in the vibrant souks of Marrakech, inspired by the generations of *maalems* (master artisans) who dedicated their lives to the art of the caftan.</p>
            <p>We believe that a caftan is more than a garment; it is a canvas of cultural history, woven with stories of celebration, beauty, and grace. Our mission is to carry this legacy forward, blending timeless techniques with contemporary silhouettes.</p>
          </div>
          <div className="about-image">
            <img src="https://images.unsplash.com/photo-1549439602-43ebca2327af?q=80&w=800&auto=format&fit=crop" alt="Traditional Moroccan Architecture" loading="lazy" />
          </div>
        </div>

        {/* Craftsmanship Section */}
        <div className="grid grid-cols-2 about-section reverse-mobile">
          <div className="about-image">
            <img src="https://images.unsplash.com/photo-1618331835717-801e976710b2?q=80&w=800&auto=format&fit=crop" alt="Craftsmanship Detail" loading="lazy" />
          </div>
          <div className="about-text">
            <h2>The Art of the Handmade</h2>
            <p>Every piece that bears the Maison Caftan name is meticulously handcrafted. From the rich, flowing silks we select to the intricate *sfifa* braiding and *aakad* buttons, we never compromise on quality.</p>
            <ul className="craft-list">
              <li><strong>Premium Fabrics:</strong> Sourced globally, from French lace to Indian silks, serving as the perfect foundation.</li>
              <li><strong>Hand-Embroidered:</strong> Featuring *dsam*, *zwak*, and traditional geometric patterns sewn by hand.</li>
              <li><strong>Made to Measure:</strong> Creating bespoke fits that flatter every silhouette and empower the wearer.</li>
            </ul>
          </div>
        </div>

      </div>

    </div>
  );
};

export default About;
