import React, { useState, useMemo, useEffect } from 'react';
import ProductCard from './ProductCard';

const ProductList = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('name');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch products from API
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);
        
        console.log('Starting API call to: https://localhost:7222/api/Products');
        
        const response = await fetch('https://localhost:7222/api/Products', {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        });
        
        console.log('Response status:', response.status);
        console.log('Response ok:', response.ok);
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        console.log('API Response:', data); // Debug log
        
        // Transform API data to match our component structure
        const transformedProducts = data.map(product => ({
          ...product,
          image: `https://picsum.photos/400/300?random=${product.id}`, // Placeholder images
          category: 'General', // Default category since API doesn't provide it
          rating: parseFloat((Math.random() * (5 - 3.5) + 3.5).toFixed(1)), // Random rating between 3.5-5
          description: `High-quality ${product.name.toLowerCase()} for your needs`
        }));
        
        console.log('Transformed Products:', transformedProducts); // Debug log
        setProducts(transformedProducts);
      } catch (err) {
        console.error('Error fetching products:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Get unique categories
  const categories = useMemo(() => {
    console.log('Products for categories:', products); // Debug log
    const cats = ['All', ...new Set(products.map(product => product.category))];
    console.log('Categories:', cats); // Debug log
    return cats;
  }, [products]);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    console.log('All products:', products); // Debug log
    console.log('Search term:', searchTerm); // Debug log
    console.log('Selected category:', selectedCategory); // Debug log
    
    let filtered = products.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           product.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });

    console.log('Filtered products:', filtered); // Debug log

    // Sort products
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'rating':
          return b.rating - a.rating;
        case 'name':
        default:
          return a.name.localeCompare(b.name);
      }
    });

    return filtered;
  }, [searchTerm, selectedCategory, sortBy, products]);

  return (
    <div>
      {/* Search and Filter Section */}
      <div className="row mb-4">
        <div className="col-md-4 mb-3">
          <div className="input-group">
            <span className="input-group-text">
              <i className="bi bi-search"></i>
            </span>
            <input
              type="text"
              className="form-control"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
        
        <div className="col-md-4 mb-3">
          <select
            className="form-select"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            {categories.map(category => (
              <option key={category} value={category}>
                {category} {category !== 'All' && `(${products.filter(p => p.category === category).length})`}
              </option>
            ))}
          </select>
        </div>
        
        <div className="col-md-4 mb-3">
          <select
            className="form-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="name">Sort by Name</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
          </select>
        </div>
      </div>

      {/* Results Summary */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h5 className="text-muted mb-0">
          {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''} found
        </h5>
        
        {/* Debug button */}
        <button 
          className="btn btn-info btn-sm me-2"
          onClick={() => {
            console.log('Current state:');
            console.log('products:', products);
            console.log('loading:', loading);
            console.log('error:', error);
            console.log('filteredProducts:', filteredProducts);
          }}
        >
          Debug
        </button>
        
        {(searchTerm || selectedCategory !== 'All') && (
          <button
            className="btn btn-outline-secondary btn-sm"
            onClick={() => {
              setSearchTerm('');
              setSelectedCategory('All');
            }}
          >
            <i className="bi bi-x-circle me-1"></i>
            Clear Filters
          </button>
        )}
      </div>

      {/* Products Grid */}
      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <h4 className="text-muted mt-3">Loading products...</h4>
        </div>
      ) : error ? (
        <div className="text-center py-5">
          <i className="bi bi-exclamation-triangle display-1 text-danger"></i>
          <h4 className="text-danger mt-3">Error loading products</h4>
          <p className="text-muted">{error}</p>
          <button 
            className="btn btn-primary"
            onClick={() => window.location.reload()}
          >
            <i className="bi bi-arrow-clockwise me-1"></i>
            Try Again
          </button>
        </div>
      ) : filteredProducts.length > 0 ? (
        <div className="row">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-5">
          <i className="bi bi-search display-1 text-muted"></i>
          <h4 className="text-muted mt-3">No products found</h4>
          <p className="text-muted">Try adjusting your search or filter criteria</p>
        </div>
      )}
    </div>
  );
};

export default ProductList;