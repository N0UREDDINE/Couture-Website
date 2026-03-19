import { Link } from 'react-router-dom';
import { products } from '../data/products';
import { ArrowRight } from 'lucide-react';
import './Home.css';

const Home = () => {
  const featuredProducts = products.filter(p => p.featured).slice(0, 3);

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <span className="hero-subtitle">Caftan Zineb Haute Couture</span>
          <h1 className="hero-title">Sustainable Modernity</h1>
          <p className="hero-desc">Discover the art of Moroccan craftsmanship with our meticulously handcrafted jellabas and caftans.</p>
          <div className="hero-buttons">
            <a href="https://www.instagram.com/zineb_bouzekri_couture/" target="_blank" rel="noopener noreferrer" className="btn btn-primary">Discover on Instagram</a>
          </div>
        </div>
      </section>

      {/* Featured Collection */}
      <section className="section featured-section container">
        <div className="section-header text-center">
          <h2>Featured Creations</h2>
          <p className="text-muted">Explore our most sought-after designs</p>
        </div>

        <div className="grid grid-cols-3 product-grid">
          {featuredProducts.map((product) => (
            <Link to={`/product/${product.id}`} className="product-card" key={product.id}>
              <div className="product-image-container">
                <span className={`product-badge ${product.status === 'rental' ? 'rent' : 'sale'}`} style={{ position: 'absolute', top: '10px', left: '10px' }}>
                  {product.status === 'rental' ? 'For Rent' : 'For Sale'}
                </span>
                <img src={product.images[0]} alt={product.name} loading="lazy" />
                <div className="product-overlay">
                  <span>View Details</span>
                </div>
              </div>
              <div className="product-info">
                <h3>{product.name}</h3>
                <span className="product-price">{product.price}</span>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-xl">
          <Link to="/collections" className="btn btn-outline" style={{ marginTop: 'var(--spacing-lg)' }}>
            Explore Collections <ArrowRight size={18} style={{ marginLeft: '8px' }} />
          </Link>
        </div>
      </section>

      {/* Brand Highlight */}
      <section className="brand-highlight">
        <div className="grid grid-cols-2">
          <div className="brand-highlight-image">
            <img
              src="/images/navy_velvet.png"
              alt="Moroccan Craftsmanship"
              loading="lazy"
            />
          </div>
          <div className="brand-highlight-content">
            <h2>Form, Function & Elegance</h2>
            <p>At Caftan Zineb Haute Couture, we reinterpret traditional Moroccan pieces to highlight the beauty and modernity of the cuts. Moving beyond pure ornamentation, our designs feature highly wearable silhouettes adapted for contemporary living.</p>
            <p>We blend timeless techniques with modern silhouettes, creating garments that are not just worn, but cherished for generations.</p>
            <Link to="/about" className="btn btn-outline" style={{ marginTop: 'var(--spacing-md)' }}>Discover Our Story</Link>
          </div>
        </div>
      </section>

      {/* Categories Banner */}
      <section className="section container categories-banner">
        <div className="grid grid-cols-2 gap-lg">
          <Link to="/collections/rental" className="category-banner-item">
            <img src="/images/rose_jellaba.png" alt="Rental Pieces" />
            <div className="category-banner-overlay">
              <h3>Rental Pieces</h3>
              <span>Explore Rental Collection</span>
            </div>
          </Link>
          <Link to="/collections/sale" className="category-banner-item">
            <img src="/images/gold_caftan.png" alt="Pieces for Sale" />
            <div className="category-banner-overlay">
              <h3>Pieces for Sale</h3>
              <span>Shop Available Pieces</span>
            </div>
          </Link>
        </div>
      </section>

    </div>
  );
};

export default Home;
