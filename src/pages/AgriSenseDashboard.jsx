import React from 'react';
import CommodityTracker from '../components/CommodityTracker';
import { Sprout } from 'lucide-react';

const AgriSenseDashboard = () => {
  return (
    <div className="container" style={{ paddingTop: '40px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '32px', padding: '24px', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '12px', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
        <div style={{ background: 'var(--success)', padding: '16px', borderRadius: '50%', color: 'white' }}>
          <Sprout size={32} />
        </div>
        <div>
          <h1 style={{ fontSize: '2rem', margin: 0, color: 'var(--success)' }}>AgriSense Pro</h1>
          <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '1.1rem' }}>Cooperative Farm Data Dashboard</p>
        </div>
      </div>
      
      <CommodityTracker />
    </div>
  );
};

export default AgriSenseDashboard;
