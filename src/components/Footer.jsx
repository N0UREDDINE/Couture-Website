import { Link } from 'react-router-dom';
import { Instagram, MapPin, Mail, Phone } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid grid grid-cols-4">

          <div className="footer-brand">
            <h2>CAFTAN ZINEB</h2>
            <p>Haute Couture & Moroccan Elegance.</p>
            <p className="footer-desc">Reinterpreting traditional cuts with highly-wearable, modern silhouettes crafted with passion.</p>
          </div>

          <div className="footer-links">
            <h3>Shop</h3>
            <ul>
              <li><Link to="/collections/jellabas">Jellabas</Link></li>
              <li><Link to="/collections/caftans">Caftans</Link></li>
            </ul>
          </div>

          <div className="footer-links">
            <h3>Brand</h3>
            <ul>
              <li><Link to="/about">Our Story</Link></li>
              <li><Link to="/gallery">Lookbook</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="footer-contact">
            <h3>Connect</h3>
            <ul className="contact-list">
              <li><MapPin size={16} /><span>AlWifaq, Agadir, Morocco</span></li>
              <li><Phone size={16} /><span>+212 618011767</span></li>
              <li><Mail size={16} /><span>noureddineelfaqir9@gmail.com</span></li>
            </ul>
            <div className="footer-social">
              <a href="https://www.instagram.com/zineb_bouzekri_couture/" target="_blank" rel="noopener noreferrer">
                <Instagram size={24} />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Caftan Zineb Haute Couture. All rights reserved.</p>
          <div className="footer-bottom-links">
            <Link to="#">Terms of Service</Link>
            <Link to="#">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
