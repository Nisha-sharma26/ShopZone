import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { CheckCircle } from 'lucide-react';

const Checkout = () => {
  const { cart, cartTotal } = useCart();
  const navigate = useNavigate();
  const [processing, setProcessing] = useState(false);
  const [completed, setCompleted] = useState(false);

  const handleCheckout = () => {
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      setCompleted(true);
    }, 2000);
  };

  if (completed) {
    return (
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 'calc(100vh - 100px)' }}>
        <div className="glass-panel" style={{ textAlign: 'center', maxWidth: '500px', padding: '60px 40px' }}>
          <CheckCircle size={80} style={{ color: 'var(--success)', marginBottom: '24px', margin: '0 auto' }} />
          <h2 style={{ fontSize: '2.5rem', marginBottom: '16px' }}>Payment Successful!</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '32px', fontSize: '1.1rem' }}>
            Thank you for your order. Your items will be shipped shortly.
          </p>
          <button onClick={() => navigate('/')} className="btn btn-primary" style={{ padding: '12px 32px' }}>
            Return to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingTop: '40px' }}>
      <div className="glass-panel" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '32px', textAlign: 'center' }}>Secure Checkout</h2>
        
        <div style={{ marginBottom: '40px' }}>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '16px', borderBottom: '1px solid var(--glass-border)', paddingBottom: '8px' }}>Order Details</h3>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.2rem', marginBottom: '8px' }}>
            <span>Total Items:</span>
            <span>{cart.length}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.5rem', fontWeight: 'bold' }}>
            <span>Total Amount:</span>
            <span style={{ color: 'var(--accent-color)' }}>₹{cartTotal.toFixed(2)}</span>
          </div>
        </div>
        
        <button 
          onClick={handleCheckout} 
          disabled={processing || cart.length === 0}
          className={`btn btn-primary ${processing ? 'loading' : ''}`} 
          style={{ width: '100%', padding: '16px', fontSize: '1.2rem', opacity: cart.length === 0 ? 0.5 : 1 }}
        >
          {processing ? 'Processing Payment...' : 'Confirm Payment'}
        </button>
      </div>
    </div>
  );
};

export default Checkout;
