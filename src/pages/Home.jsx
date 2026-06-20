import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: 'calc(100vh - 100px)', textAlign: 'center' }}>
      <div style={{ maxWidth: '800px', width: '100%', padding: '40px' }}>
        <h1 style={{ fontSize: '3.5rem', marginBottom: '24px', color: 'var(--text-primary)' }}>
          Welcome to ShopZone
        </h1>
        <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', marginBottom: '40px', lineHeight: '1.6' }}>
          Your one-stop destination for premium products. Browse our catalog, manage your cart, and enjoy a seamless shopping experience.
        </p>
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
          <Link to="/shop" className="btn btn-primary" style={{ fontSize: '1.1rem', padding: '12px 32px' }}>
            Browse Products
          </Link>
          <Link to="/contact" className="btn" style={{ fontSize: '1.1rem', padding: '12px 32px', background: 'rgba(255, 255, 255, 0.1)' }}>
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
