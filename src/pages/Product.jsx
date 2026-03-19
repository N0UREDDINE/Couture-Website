import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProductById } from '../data/products';
import { MessageCircle, ArrowLeft, Check } from 'lucide-react';
import './Product.css';

const Product = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [mainImage, setMainImage] = useState('');

  useEffect(() => {
    const foundProduct = getProductById(id);
    if (foundProduct) {
      setProduct(foundProduct);
      setMainImage(foundProduct.images[0]);
    }
    window.scrollTo(0, 0);
  }, [id]);

  if (!product) {
    return (
      <div className="section container text-center">
        <h2>Product Not Found</h2>
        <Link to="/collections" className="btn btn-primary" style={{ marginTop: 'var(--spacing-lg)' }}>Return to Collections</Link>
      </div>
    );
  }

  const handleWhatsAppOrder = () => {
    const phoneNumber = "212618011767";
    const action = product.status === 'rental' ? 'rent' : 'purchase';
    const message = `Hello Caftan Zineb! I would like to ${action} the "${product.name}". Could you please provide more details?`;
    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="product-page">
      <div className="container">

        {/* Breadcrumb */}
        <div className="breadcrumb">
          <Link to="/collections"><ArrowLeft size={15} /> Back to Collections</Link>
          <span className="breadcrumb-sep">/</span>
          <span>{product.name}</span>
        </div>

        {/* Main Layout */}
        <div className="product-layout">

          {/* Left: Image Gallery */}
          <div className="product-gallery">
            <div className="main-image">
              <span className={`product-badge ${product.status === 'rental' ? 'rent' : 'sale'} product-badge-overlay`}>
                {product.status === 'rental' ? 'For Rent' : 'For Sale'}
              </span>
              <img src={mainImage} alt={product.name} />
            </div>
            {product.images.length > 1 && (
              <div className="thumbnail-list">
                {product.images.map((img, idx) => (
                  <div
                    key={idx}
                    className={`thumbnail ${mainImage === img ? 'active' : ''}`}
                    onClick={() => setMainImage(img)}
                  >
                    <img src={img} alt={`${product.name} ${idx + 1}`} />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right: Product Info */}
          <div className="product-details">

            {/* Category & Title */}
            <p className="product-category-label">{product.category.replace('-', ' ')}</p>
            <h1 className="product-title">{product.name}</h1>
            <p className="product-price">{product.price}</p>

            <div className="product-divider" />

            {/* Description */}
            <p className="product-description">{product.description}</p>

            {/* Meta info cards */}
            <div className="product-meta-grid">
              <div className="meta-card">
                <span className="meta-label">Fabric</span>
                <span className="meta-value">{product.fabric}</span>
              </div>
              <div className="meta-card">
                <span className="meta-label">Available Sizes</span>
                <div className="size-options">
                  {product.sizes.map(size => (
                    <span key={size} className="size-badge">{size}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Assurances */}
            <ul className="product-assurances">
              <li><Check size={14} /> Handcrafted by Moroccan artisans</li>
              <li><Check size={14} /> Custom sizing available on request</li>
              <li><Check size={14} /> {product.status === 'rental' ? 'Cleaned & prepared for rental' : 'Worldwide shipping available'}</li>
            </ul>

            {/* CTA Button */}
            <div className="product-actions">
              <button className="btn btn-whatsapp full-width-btn" onClick={handleWhatsAppOrder}>
                <MessageCircle size={20} />
                {product.status === 'rental' ? 'Enquire About Renting' : 'Order via WhatsApp'}
              </button>
              <p className="shipping-note">We respond within 24 hours · Secure & personal service</p>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Product;
