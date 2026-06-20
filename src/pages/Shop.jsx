import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('https://dummyjson.com/products');
        const data = await response.json();
        setProducts(data.products);
      } catch (error) {
        console.error("Failed to fetch products", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return (
      <div className="container" style={{ paddingTop: '40px' }}>
        <h2 style={{ marginBottom: '24px' }}>Our Products</h2>
        <div className="product-grid">
          {[...Array(8)].map((_, index) => (
            <div key={index} className="glass-panel" style={{ height: '350px', padding: 0, overflow: 'hidden' }}>
              <div className="loading-skeleton" style={{ height: '200px', width: '100%', borderRadius: 0 }}></div>
              <div style={{ padding: '20px' }}>
                <div className="loading-skeleton" style={{ height: '24px', width: '80%', marginBottom: '16px' }}></div>
                <div className="loading-skeleton" style={{ height: '24px', width: '40%' }}></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingTop: '40px' }}>
      <h2 style={{ marginBottom: '24px', fontSize: '2rem' }}>Our Products</h2>
      <div className="product-grid">
        {products.map((product) => (
          <Link to={`/product/${product.id}`} key={product.id} className="glass-panel product-card" style={{ padding: 0, overflow: 'hidden' }}>
            <img src={product.thumbnail} alt={product.title} className="product-image" />
            <div className="product-info">
              <h3 className="product-title">{product.title}</h3>
              <p className="product-price">₹{product.price.toFixed(2)}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Shop;
