import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { UserCircle } from 'lucide-react';

const Login = () => {
  const { loginAsGuest } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  
  const from = location.state?.from?.pathname || "/";

  const handleLogin = () => {
    loginAsGuest();
    navigate(from, { replace: true });
  };

  return (
    <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 'calc(100vh - 100px)' }}>
      <div className="glass-panel" style={{ maxWidth: '400px', width: '100%', textAlign: 'center', padding: '40px' }}>
        <UserCircle size={64} style={{ color: 'var(--accent-color)', marginBottom: '24px' }} />
        <h2 style={{ fontSize: '2rem', marginBottom: '16px' }}>Welcome Back</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '32px' }}>
          Please log in to continue to your destination.
        </p>
        
        <button onClick={handleLogin} className="btn btn-primary" style={{ width: '100%', padding: '16px', fontSize: '1.1rem' }}>
          Login as Guest
        </button>
      </div>
    </div>
  );
};

export default Login;
