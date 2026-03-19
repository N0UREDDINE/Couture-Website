import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Instagram } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <nav className={`navbar ${scrolled ? 'nav-scrolled' : ''} ${!isHome && !scrolled ? 'nav-solid' : ''}`}>
      <div className="container nav-container">

        {/* Mobile Menu Toggle */}
        <button className="mobile-menu-btn" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* Brand Logo/Name */}
        <Link to="/" className="brand-logo">
          <img src="/images/logo.png" alt="Caftan Zineb Haute Couture Logo" className="navbar-logo-img" style={{ objectFit: 'contain', filter: 'brightness(1.5) saturate(1.5) drop-shadow(0 1px 3px rgba(0,0,0,0.4))' }} />
        </Link>

        {/* Desktop Navigation */}
        <div className={`nav-links ${isOpen ? 'nav-open' : ''}`}>
          <Link to="/" className="nav-link">Home</Link>

          <div className="dropdown">
            <Link to="/collections" className="nav-link dropdown-toggle">Collections</Link>
            <div className="dropdown-menu">
              <div style={{ padding: '0 1rem', fontSize: '0.8rem', color: 'var(--color-primary)', fontFamily: 'var(--font-heading)', marginTop: '0.5rem', marginBottom: '0.25rem' }}>By Category</div>
              <Link to="/collections/jellabas">Jellabas</Link>
              <Link to="/collections/caftans">Caftans</Link>
              <div style={{ padding: '0 1rem', fontSize: '0.8rem', color: 'var(--color-primary)', fontFamily: 'var(--font-heading)', marginTop: '1rem', marginBottom: '0.25rem' }}>Availability</div>
              <Link to="/collections/rental">Rental Pieces</Link>
              <Link to="/collections/sale">Pieces for Sale</Link>
            </div>
          </div>

          <Link to="/about" className="nav-link">About Us</Link>
          <Link to="/gallery" className="nav-link">Lookbook</Link>
          <Link to="/contact" className="nav-link">Contact</Link>

          {/* Mobile Only Extras */}
          <div className="mobile-extras">
            <a href="https://www.instagram.com/zineb_bouzekri_couture/" target="_blank" rel="noopener noreferrer" className="nav-social">
              <Instagram size={20} />
            </a>
          </div>
        </div>

        {/* Desktop Extras */}
        <div className="desktop-extras">
          <a href="https://www.instagram.com/zineb_bouzekri_couture/" target="_blank" rel="noopener noreferrer" className="nav-social">
            <Instagram size={20} /> <span>IG</span>
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
