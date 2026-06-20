// Simulated Mock Data
const mockData = {
  'https://api.agrisense.com/marketdata/v1/wheat': {
    crop: "Wheat",
    priceUSD: 4.85, // Below $5.00 for critical alert test
    unit: "bushel",
    timestamp: new Date().toISOString()
  },
  'https://api.agrisense.com/marketdata/v1/corn': {
    crop: "Corn",
    priceUSD: 5.20,
    unit: "bushel",
    timestamp: new Date().toISOString()
  },
  'https://api.agrisense.com/marketdata/v1/soy': {
    crop: "Soybeans",
    priceUSD: 13.50,
    unit: "bushel",
    timestamp: new Date().toISOString()
  },
  'https://api.agrisense.com/marketdata/v1/globalindex': {
    indexName: "AgriGlobal-500",
    value: 1523.45,
    change: "+0.5%",
    timestamp: new Date().toISOString()
  }
};

// Simulated Fetch wrapper with artificial delays and failure modes
export const mockFetch = async (url, options = {}) => {
  const signal = options.signal;
  
  return new Promise((resolve, reject) => {
    // 20% chance to fail randomly to simulate network issues
    const shouldFail = Math.random() < 0.2;
    
    // Random delay between 500ms and 6000ms (to occasionally trigger the 5s timeout)
    const delay = Math.random() * 5500 + 500;

    const timeoutId = setTimeout(() => {
      if (shouldFail) {
        reject(new TypeError('Failed to fetch'));
      } else if (mockData[url]) {
        resolve({
          ok: true,
          json: async () => mockData[url]
        });
      } else {
        resolve({
          ok: false,
          status: 404,
          json: async () => ({ error: 'Not found' })
        });
      }
    }, delay);

    // Support AbortController
    if (signal) {
      signal.addEventListener('abort', () => {
        clearTimeout(timeoutId);
        reject(new DOMException('Aborted', 'AbortError'));
      });
    }
  });
};
