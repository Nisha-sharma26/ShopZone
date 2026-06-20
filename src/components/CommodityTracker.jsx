import React, { useState, useEffect } from 'react';
import { mockFetch } from '../utils/agrisenseAPI';
import { RefreshCw, AlertTriangle } from 'lucide-react';

const ENDPOINTS = [
  'https://api.agrisense.com/marketdata/v1/wheat',
  'https://api.agrisense.com/marketdata/v1/corn',
  'https://api.agrisense.com/marketdata/v1/soy',
  'https://api.agrisense.com/marketdata/v1/globalindex'
];

const CommodityTracker = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [globalError, setGlobalError] = useState(false);
  const [alerts, setAlerts] = useState([]);

  const fetchWithTimeoutAndRetry = async (url, retries = 1) => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000); // 5-second timeout

    try {
      const response = await mockFetch(url, { signal: controller.signal });
      clearTimeout(timeoutId);
      
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      return await response.json();
    } catch (error) {
      clearTimeout(timeoutId);
      if (retries > 0) {
        console.warn(`[CMD-WARN] Fetch failed for ${url}. Retrying in 1s...`);
        await new Promise(res => setTimeout(res, 1000));
        return fetchWithTimeoutAndRetry(url, retries - 1);
      }
      throw error;
    }
  };

  const initializeMarketDataModule = async () => {
    setLoading(true);
    setGlobalError(false);
    setAlerts([]);
    
    console.log("[CMD-INFO] Initializing Market Data Module...");

    try {
      const promises = ENDPOINTS.map(url => fetchWithTimeoutAndRetry(url));
      const results = await Promise.allSettled(promises);

      const allFailed = results.every(res => res.status === 'rejected');
      
      if (allFailed) {
        console.error("[CMD-001] Global Failure: All commodity data streams offline.");
        setGlobalError(true);
        setLoading(false);
        return;
      }

      const consolidatedData = [];
      const newAlerts = [];

      results.forEach((result, index) => {
        const url = ENDPOINTS[index];
        
        if (result.status === 'fulfilled') {
          const raw = result.value;
          
          // Normalization
          const isIndex = !!raw.indexName;
          const itemName = isIndex ? raw.indexName : raw.crop;
          const displayPrice = isIndex ? `₹${raw.value.toFixed(2)}` : `₹${raw.priceUSD.toFixed(2)}/${raw.unit}`;
          const lastUpdateTimestamp = new Date(raw.timestamp).toLocaleTimeString();
          
          let status = 'Stable';
          if (!isIndex && raw.priceUSD < 5.00) status = 'Critical';
          else if (!isIndex && raw.priceUSD > 10.00) status = 'Volatile';
          
          const trendIndicator = raw.change && raw.change.startsWith('-') ? 'down' : 'up';

          consolidatedData.push({
            id: url,
            itemName,
            displayPrice,
            lastUpdateTimestamp,
            status,
            trendIndicator,
            isAvailable: true
          });

          // Business Logic Alerts
          if (status === 'Critical') {
            newAlerts.push({
              id: url + '-critical',
              itemName,
              displayPrice,
              lastUpdateTimestamp,
              message: 'CRITICAL: Price below strategic threshold! Review inventory/sales strategy immediately.',
              type: 'critical-price-alert'
            });
          }

          console.log(`[CMD-INFO] Successfully processed data for ${itemName}`);
        } else {
          console.error(`[CMD-ERR] Failed to fetch data from ${url}:`, result.reason);
          // Partial Failure
          const fallbackName = url.split('/').pop().toUpperCase();
          consolidatedData.push({
            id: url,
            itemName: fallbackName,
            displayPrice: 'Data Unavailable',
            lastUpdateTimestamp: 'N/A',
            status: 'Unavailable',
            trendIndicator: 'flat',
            isAvailable: false
          });

          newAlerts.push({
            id: url + '-warning',
            itemName: fallbackName,
            displayPrice: 'N/A',
            lastUpdateTimestamp: 'N/A',
            message: `WARNING: Could not retrieve ${fallbackName} data. Displaying partial market overview.`,
            type: 'warning'
          });
        }
      });

      setData(consolidatedData);
      setAlerts(newAlerts);
    } catch (error) {
      console.error("[CMD-FATAL] Unexpected error in initialization:", error);
      setGlobalError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Phase 1.2: Invoked on component mount (acting as module load)
    initializeMarketDataModule();
  }, []);

  if (loading) {
    return (
      <div className="glass-panel" style={{ padding: '32px' }}>
        <h3 style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <RefreshCw className="spinner" size={24} style={{ animation: 'spin 2s linear infinite' }} />
          Loading Market Data...
        </h3>
        <div className="loading-skeleton" style={{ height: '200px', width: '100%' }}></div>
        <style>{`@keyframes spin { 100% { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  if (globalError) {
    return (
      <div className="glass-panel" style={{ textAlign: 'center', padding: '40px', borderColor: 'var(--danger)' }}>
        <AlertTriangle size={64} style={{ color: 'var(--danger)', margin: '0 auto 16px' }} />
        <h3 style={{ fontSize: '1.5rem', marginBottom: '16px', color: 'var(--danger)' }}>Critical Market Data Stream Offline</h3>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>
          Unable to retrieve real-time commodity prices. Please check your network connection or contact AgriSense Support (Error Code: CMD-001).
        </p>
        <button onClick={initializeMarketDataModule} className="btn btn-primary" style={{ padding: '12px 24px' }}>
          Retry Now
        </button>
      </div>
    );
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h2 style={{ fontSize: '1.8rem' }}>Market Intelligence Dashboard</h2>
        <button onClick={initializeMarketDataModule} className="btn" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <RefreshCw size={18} /> Refresh Data
        </button>
      </div>

      {/* Phase 3.2: Alerts Panel */}
      {alerts.length > 0 && (
        <div id="marketAlertsPanel" style={{ marginBottom: '24px' }}>
          {alerts.map(alert => (
            <div key={alert.id} className={`alert ${alert.type}`} style={alert.type === 'warning' ? { borderLeft: '4px solid var(--warning)', background: 'rgba(245, 158, 11, 0.1)' } : {}}>
              <div style={{ flex: 1 }}>
                <strong>{alert.itemName} ({alert.displayPrice})</strong> - <span style={{ fontSize: '0.9em', color: 'var(--text-secondary)' }}>Last updated: {alert.lastUpdateTimestamp}</span>
                <p style={{ marginTop: '4px', fontWeight: '500' }}>{alert.message}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Phase 3.3: Dashboard Rendering */}
      <div id="commodityDashboard" className="glass-panel" style={{ overflowX: 'auto' }}>
        <table className="dashboard-table">
          <thead>
            <tr>
              <th>Commodity / Index</th>
              <th>Current Price</th>
              <th>Daily Trend</th>
              <th>Status</th>
              <th>Last Updated</th>
            </tr>
          </thead>
          <tbody>
            {data.map(item => (
              <tr key={item.id} className={!item.isAvailable ? 'row-unavailable' : ''}>
                <td style={{ fontWeight: '600' }}>{item.itemName}</td>
                <td>{item.displayPrice}</td>
                <td>
                  {item.trendIndicator === 'up' ? (
                    <span style={{ color: 'var(--success)' }}>▲ Up</span>
                  ) : item.trendIndicator === 'down' ? (
                    <span style={{ color: 'var(--danger)' }}>▼ Down</span>
                  ) : (
                    <span style={{ color: 'var(--text-secondary)' }}>▬ Flat</span>
                  )}
                </td>
                <td>
                  <span className={`status-${item.status.toLowerCase()}`} style={{ fontWeight: 'bold' }}>
                    {item.status}
                  </span>
                </td>
                <td style={{ color: 'var(--text-secondary)', fontSize: '0.9em' }}>{item.lastUpdateTimestamp}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {/* 
        Phase 5 Conceptual Considerations:
        - Future Refresh: If a user interactively demands refreshes, we should implement a debounce (e.g. lodash.debounce) to limit API calls to 1 per 10 seconds.
        - Client-Side Caching: To improve perceived performance, we could cache the successful `consolidatedData` array in `sessionStorage`. On initial load, we would render the cached data immediately with a background fetch silently updating it if the cache is older than 5 minutes.
      */}
    </div>
  );
};

export default CommodityTracker;
