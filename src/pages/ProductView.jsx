import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { ArrowLeft, ShoppingCart } from 'lucide-react';

const ProductView = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(`https://dummyjson.com/products/${id}`);
        const data = await response.json();
        setProduct(data);
      } catch (error) {
        console.error("Failed to fetch product", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    setAdding(true);
    addToCart(product);
    setTimeout(() => setAdding(false), 500);
  };

  if (loading) {
    return (
      <div className="container" style={{ paddingTop: '40px' }}>
        <div className="glass-panel" style={{ height: '500px', display: 'flex' }}>
          <div className="loading-skeleton" style={{ flex: 1, borderRadius: '8px' }}></div>
          <div style={{ flex: 1, padding: '40px' }}>
            <div className="loading-skeleton" style={{ height: '40px', width: '80%', marginBottom: '24px' }}></div>
            <div className="loading-skeleton" style={{ height: '30px', width: '40%', marginBottom: '32px' }}></div>
            <div className="loading-skeleton" style={{ height: '100px', width: '100%', marginBottom: '32px' }}></div>
            <div className="loading-skeleton" style={{ height: '50px', width: '200px' }}></div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) return <div className="container"><p>Product not found.</p></div>;

  return (
    <div className="container" style={{ paddingTop: '40px' }}>
      <button onClick={() => navigate(-1)} className="btn" style={{ marginBottom: '24px', padding: '8px 16px' }}>
        <ArrowLeft size={20} style={{ marginRight: '8px' }} /> Back to Shop
      </button>

      <div className="glass-panel" style={{ display: 'flex', flexWrap: 'wrap', gap: '40px' }}>
        <div style={{ flex: '1 1 400px', minWidth: '300px' }}>
          <img 
            src={product.images && product.images.length > 0 ? product.images[0] : product.thumbnail} 
            alt={product.title} 
            style={{ width: '100%', height: 'auto', borderRadius: '12px', background: 'white' }} 
          />
        </div>
        
        <div style={{ flex: '1 1 400px', display: 'flex', flexDirection: 'column' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '16px' }}>{product.title}</h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
            <span style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--accent-color)' }}>
              ₹{product.price.toFixed(2)}
            </span>
            <span style={{ padding: '4px 12px', background: 'rgba(59, 130, 246, 0.2)', color: 'var(--accent-color)', borderRadius: '16px', fontSize: '0.9rem' }}>
              {product.category}
            </span>
          </div>
          
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', lineHeight: '1.6', marginBottom: '40px' }}>
            {product.description}
          </p>

          <button 
            className={`btn btn-primary ${adding ? 'adding' : ''}`} 
            onClick={handleAddToCart}
            style={{ marginTop: 'auto', padding: '16px', fontSize: '1.1rem', transform: adding ? 'scale(0.95)' : 'none' }}
          >
            <ShoppingCart size={24} style={{ marginRight: '12px' }} />
            {adding ? 'Added!' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductView;
