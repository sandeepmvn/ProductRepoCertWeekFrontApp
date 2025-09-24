import React from 'react';

const ProductCard = ({ product }) => {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<i key={i} className="bi bi-star-fill text-warning"></i>);
    }

    if (hasHalfStar) {
      stars.push(<i key="half" className="bi bi-star-half text-warning"></i>);
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<i key={`empty-${i}`} className="bi bi-star text-warning"></i>);
    }

    return stars;
  };

  return (
    <div className="col-lg-3 col-md-4 col-sm-6 mb-4">
      <div className="card h-100 border-0 shadow-sm">
        <div className="position-relative overflow-hidden">
          <img 
            src={product.image} 
            className="card-img-top" 
            alt={product.name}
            style={{ height: '200px', objectFit: 'cover' }}
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/400x300/f8f9fa/6c757d?text=Product+Image';
            }}
          />
          {product.category && (
            <div className="position-absolute top-0 end-0 m-2">
              <span className="badge bg-primary rounded-pill px-3 py-2">
                {product.category}
              </span>
            </div>
          )}
        </div>
        
        <div className="card-body d-flex flex-column">
          <h5 className="card-title fw-bold text-dark mb-2">
            {product.name}
          </h5>
          
          {product.description && (
            <p className="card-text text-muted small mb-3 flex-grow-1">
              {product.description}
            </p>
          )}
          
          {product.rating && (
            <div className="d-flex align-items-center mb-3">
              <div className="me-2">
                {renderStars(product.rating)}
              </div>
              <small className="text-muted">({product.rating})</small>
            </div>
          )}
          
          <div className="d-flex justify-content-between align-items-center">
            <div className="price-tag rounded-pill px-3 py-2">
              <strong>{formatPrice(product.price)}</strong>
            </div>
            <button className="btn btn-outline-primary btn-sm">
              <i className="bi bi-cart-plus me-1"></i>
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;