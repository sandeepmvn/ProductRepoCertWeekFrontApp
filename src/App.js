import React from 'react';
import ProductList from './components/ProductList';

const App = () => {
  return (
    <div className="min-vh-100">
      {/* Header */}
      <header className="py-4 mb-4">
        <div className="container">
          <div className="text-center text-white">
            <h1 className="display-4 fw-bold mb-2">
              <i className="bi bi-shop-window me-3"></i>
              Modern Store
            </h1>
            <p className="lead mb-0">Discover amazing products at great prices</p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main>
        <div className="container">
          <div className="container-custom">
            <div className="row">
              <div className="col-12">
                <div className="d-flex align-items-center justify-content-between mb-4">
                  <div>
                    <h2 className="fw-bold text-dark mb-1">Our Products</h2>
                    <p className="text-muted mb-0">Choose from our carefully curated selection</p>
                  </div>
                  <div className="d-none d-md-block">
                    <div className="d-flex align-items-center text-muted">
                      <i className="bi bi-shield-check me-2"></i>
                      <small>Quality Guaranteed</small>
                    </div>
                  </div>
                </div>
                
                <ProductList />
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-4 mt-5">
        <div className="container">
          <div className="text-center text-white">
            <div className="row">
              <div className="col-md-4 mb-3">
                <h6 className="fw-bold">Quick Links</h6>
                <ul className="list-unstyled">
                  <li><a href="#" className="text-white-50 text-decoration-none">About Us</a></li>
                  <li><a href="#" className="text-white-50 text-decoration-none">Contact</a></li>
                  <li><a href="#" className="text-white-50 text-decoration-none">Support</a></li>
                </ul>
              </div>
              <div className="col-md-4 mb-3">
                <h6 className="fw-bold">Categories</h6>
                <ul className="list-unstyled">
                  <li><a href="#" className="text-white-50 text-decoration-none">Electronics</a></li>
                  <li><a href="#" className="text-white-50 text-decoration-none">Audio</a></li>
                  <li><a href="#" className="text-white-50 text-decoration-none">Accessories</a></li>
                </ul>
              </div>
              <div className="col-md-4 mb-3">
                <h6 className="fw-bold">Follow Us</h6>
                <div className="d-flex justify-content-center justify-content-md-start">
                  <a href="#" className="text-white-50 me-3 fs-5"><i className="bi bi-facebook"></i></a>
                  <a href="#" className="text-white-50 me-3 fs-5"><i className="bi bi-twitter"></i></a>
                  <a href="#" className="text-white-50 me-3 fs-5"><i className="bi bi-instagram"></i></a>
                  <a href="#" className="text-white-50 fs-5"><i className="bi bi-linkedin"></i></a>
                </div>
              </div>
            </div>
            <hr className="my-4 text-white-50" />
            <p className="mb-0 text-white-50">
              &copy; 2025 Modern Store. Built with React & Bootstrap 5.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;