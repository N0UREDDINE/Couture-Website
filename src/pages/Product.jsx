import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProductById } from '../data/products';
import { MessageCircle, ArrowLeft } from 'lucide-react';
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
      <div className="section container text-center pt-xxl">
        <h2>Product Not Found</h2>
        <Link to="/collections" className="btn btn-primary mt-lg">Return to Collections</Link>
      </div>
    );
  }

  const handleWhatsAppOrder = () => {
    const phoneNumber = "212600000000";
    const message = `Hello Maison Caftan, I would like to order the "${product.name}" (${product.id}).`;
    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="product-page section container">
      
      <div className="breadcrumb">
        <Link to="/collections"><ArrowLeft size={16} /> Back to Collections</Link>
      </div>

      <div className="product-layout grid grid-cols-2">
        
        {/* Gallery */}
        <div className="product-gallery">
          <div className="main-image">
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

        {/* Details */}
        <div className="product-details">
          <div style={{ marginBottom: 'var(--spacing-md)' }}>
            <span className={`product-badge ${product.status === 'rental' ? 'rent' : 'sale'}`}>
              {product.status === 'rental' ? 'For Rent' : 'For Sale'}
            </span>
          </div>
          <span style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-primary-dark)', display: 'block', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '1px' }}>{product.category.replace('-', ' ')}</span>
          <h1 className="product-title">{product.name}</h1>
          <p className="product-price">{product.price}</p>
          
          <div className="product-description">
            <p>{product.description}</p>
          </div>
          
          <div className="product-meta">
            <div className="meta-item">
              <span className="meta-label">Fabric:</span>
              <span className="meta-value">{product.fabric}</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">Available Sizes:</span>
              <div className="size-options">
                {product.sizes.map(size => (
                  <span key={size} className="size-badge">{size}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="product-actions">
            <button className="btn btn-whatsapp full-width-btn" onClick={handleWhatsAppOrder}>
              <MessageCircle size={20} style={{ marginRight: '8px' }}/>
              Order on WhatsApp
            </button>
            <p className="shipping-note">Free worldwide shipping for orders over $500. Custom tailoring available.</p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Product;
