import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Trash2, Plus, Minus } from 'lucide-react';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();

  if (cart.length === 0) {
    return (
      <div className="container" style={{ paddingTop: '40px', textAlign: 'center' }}>
        <div className="glass-panel" style={{ maxWidth: '600px', margin: '0 auto', padding: '60px 20px' }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '16px' }}>Your Cart is Empty</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '32px' }}>Looks like you haven't added anything to your cart yet.</p>
          <Link to="/shop" className="btn btn-primary">Continue Shopping</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingTop: '40px' }}>
      <h2 style={{ fontSize: '2.5rem', marginBottom: '32px' }}>Shopping Cart</h2>
      
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '32px' }}>
        <div style={{ flex: '1 1 600px' }}>
          {cart.map((item) => (
            <div key={item.id} className="glass-panel" style={{ display: 'flex', alignItems: 'center', gap: '24px', marginBottom: '16px', padding: '16px' }}>
              <img src={item.thumbnail} alt={item.title} style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: '8px', background: 'white' }} />
              
              <div style={{ flex: 1 }}>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '8px' }}>{item.title}</h3>
                <p style={{ color: 'var(--accent-color)', fontWeight: 'bold', fontSize: '1.1rem' }}>₹{item.price.toFixed(2)}</p>
              </div>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', background: 'rgba(15, 23, 42, 0.5)', padding: '8px', borderRadius: '8px' }}>
                <button onClick={() => updateQuantity(item.id, item.quantity - 1)} style={{ background: 'transparent', border: 'none', color: 'white', cursor: 'pointer' }}>
                  <Minus size={18} />
                </button>
                <span style={{ width: '20px', textAlign: 'center', fontWeight: 'bold' }}>{item.quantity}</span>
                <button onClick={() => updateQuantity(item.id, item.quantity + 1)} style={{ background: 'transparent', border: 'none', color: 'white', cursor: 'pointer' }}>
                  <Plus size={18} />
                </button>
              </div>
              
              <button onClick={() => removeFromCart(item.id)} className="btn btn-danger" style={{ padding: '12px' }}>
                <Trash2 size={20} />
              </button>
            </div>
          ))}
        </div>
        
        <div style={{ flex: '1 1 300px', minWidth: '300px' }}>
          <div className="glass-panel" style={{ position: 'sticky', top: '100px' }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '24px', borderBottom: '1px solid var(--glass-border)', paddingBottom: '16px' }}>Order Summary</h3>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', color: 'var(--text-secondary)' }}>
              <span>Subtotal</span>
              <span>₹{cartTotal.toFixed(2)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', color: 'var(--text-secondary)' }}>
              <span>Shipping</span>
              <span>Free</span>
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '24px', paddingTop: '24px', borderTop: '1px solid var(--glass-border)', fontSize: '1.5rem', fontWeight: 'bold' }}>
              <span>Total</span>
              <span style={{ color: 'var(--accent-color)' }}>₹{cartTotal.toFixed(2)}</span>
            </div>
            
            <Link to="/checkout" className="btn btn-primary" style={{ width: '100%', marginTop: '32px', padding: '16px', fontSize: '1.2rem' }}>
              Proceed to Checkout
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
