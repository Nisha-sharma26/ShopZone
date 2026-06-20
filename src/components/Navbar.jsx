import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, LayoutDashboard } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { cartCount } = useCart();
  const { isAuthenticated, logout } = useAuth();
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <nav className="navbar">
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <Link to="/" style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--accent-color)' }}>
          ShopZone
        </Link>
      </div>

      <div className="nav-links">
        <Link to="/" className={`nav-link ${isActive('/')}`}>Home</Link>
        <Link to="/shop" className={`nav-link ${isActive('/shop')}`}>Shop</Link>
        <Link to="/contact" className={`nav-link ${isActive('/contact')}`}>Contact</Link>
        {isAuthenticated && (
          <Link to="/checkout" className={`nav-link ${isActive('/checkout')}`}>Checkout</Link>
        )}
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginLeft: '16px' }}>
          {isAuthenticated ? (
            <button onClick={logout} className="btn btn-danger" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>
              Logout
            </button>
          ) : (
            <Link to="/login" className="btn btn-primary" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>
              Login
            </Link>
          )}

          <Link to="/agrisense-dashboard" title="Commodity Tracker" className="nav-link" style={{ display: 'flex', alignItems: 'center' }}>
            <LayoutDashboard size={24} />
          </Link>

          <Link to="/cart" className="cart-icon-wrapper">
            <ShoppingCart size={24} />
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
