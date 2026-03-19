import { useEffect, useState } from 'react';
import { useParams, Link, useLocation } from 'react-router-dom';
import { getProductsByCategory, products as allProducts } from '../data/products';
import './Collections.css';

const Collections = () => {
  const { category } = useParams();
  const location = useLocation();
  const [activeCategory, setActiveCategory] = useState(category || 'all');
  const [displayedProducts, setDisplayedProducts] = useState([]);

  useEffect(() => {
    // Handle path changes (e.g. from navbar drop down)
    const newCategory = category || 'all';
    setActiveCategory(newCategory);
    setDisplayedProducts(getProductsByCategory(newCategory));
    window.scrollTo(0, 0);
  }, [category, location]);

  const categories = [
    { id: 'all', label: 'All Collections' },
    { id: 'jellabas', label: 'Jellabas' },
    { id: 'caftans', label: 'Caftans' },
    { id: 'rental', label: 'Rentals' },
    { id: 'sale', label: 'For Sale' }
  ];

  return (
    <div className="collections-page">
      {/* Page Header */}
      <div className="page-header">
        <div className="container text-center">
          <h1>{activeCategory === 'all' ? 'Our Collections' : activeCategory.replace('-', ' ')}</h1>
          <p className="text-muted">Discover the perfect piece for your next unforgettable moment.</p>
        </div>
      </div>

      <div className="container section pt-0">
        
        {/* Category Filters */}
        <div className="category-filters">
          {categories.map(cat => (
            <Link 
              key={cat.id} 
              to={cat.id === 'all' ? '/collections' : `/collections/${cat.id}`}
              className={`filter-btn ${activeCategory === cat.id ? 'active' : ''}`}
            >
              {cat.label}
            </Link>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-3 collection-grid">
          {displayedProducts.length > 0 ? (
            displayedProducts.map(product => (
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
            ))
          ) : (
            <div className="no-products">
              <p>No products found in this category. Check back soon for new arrivals.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Collections;
