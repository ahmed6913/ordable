const API_BASE_URL = process.env.NEXT_PUBLIC_ORDABLE_BASE_URL;
const API_TOKEN = process.env.NEXT_PUBLIC_ORDABLE_API_TOKEN;

const apiRequest = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const config = {
    headers: {
      'Authorization': `Bearer ${API_TOKEN}`,
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      ...options.headers,
    },
    ...options,
  };

  try {
    const response = await fetch(url, config);
    const text = await response.text();
    
    console.log(`API Request: ${options.method || 'GET'} ${url}`);
    console.log(`Response Status: ${response.status}`);
    console.log(`Response: ${text.substring(0, 500)}`);

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} - ${text}`);
    }

    // Check if response is JSON
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
      return JSON.parse(text);
    }
    
    return text;
  } catch (error) {
    console.error('API Request failed:', error);
    throw error;
  }
};

// Products API
export const getProducts = async () => {
  // Try different possible endpoints
  const endpoints = [
    'products',
    'api/products', 
    'v1/products',
    'store/products'
  ];
  
  for (const endpoint of endpoints) {
    try {
      const data = await apiRequest(endpoint);
      return Array.isArray(data) ? data : [data];
    } catch (error) {
      console.log(`Failed to fetch from ${endpoint}:`, error.message);
      continue;
    }
  }
  
  throw new Error('Could not find valid products endpoint');
};

export const getProduct = async (productId) => {
  const endpoints = [
    `products/${productId}`,
    `api/products/${productId}`,
    `product/${productId}`,
    `api/product/${productId}`
  ];
  
  for (const endpoint of endpoints) {
    try {
      return await apiRequest(endpoint);
    } catch (error) {
      console.log(`Failed to fetch from ${endpoint}:`, error.message);
      continue;
    }
  }
  
  throw new Error(`Could not find product: ${productId}`);
};

// Orders API
export const createOrder = async (orderData) => {
  const endpoints = [
    'orders',
    'api/orders',
    'v1/orders',
    'store/orders'
  ];
  
  for (const endpoint of endpoints) {
    try {
      return await apiRequest(endpoint, {
        method: 'POST',
        body: JSON.stringify(orderData),
      });
    } catch (error) {
      console.log(`Failed to create order at ${endpoint}:`, error.message);
      continue;
    }
  }
  
  throw new Error('Could not create order');
};

export const getOrder = async (orderId) => {
  const endpoints = [
    `orders/${orderId}`,
    `api/orders/${orderId}`,
    `v1/orders/${orderId}`,
    `order/${orderId}`,
    `api/order/${orderId}`
  ];
  
  for (const endpoint of endpoints) {
    try {
      return await apiRequest(endpoint);
    } catch (error) {
      console.log(`Failed to fetch order from ${endpoint}:`, error.message);
      continue;
    }
  }
  
  throw new Error(`Could not find order: ${orderId}`);
};

export const trackOrder = async (trackingId) => {
  const endpoints = [
    `orders/${trackingId}/track`,
    `api/orders/${trackingId}/track`,
    `tracking/${trackingId}`,
    `api/tracking/${trackingId}`,
    `orders/${trackingId}`,
    `api/orders/${trackingId}`
  ];
  
  for (const endpoint of endpoints) {
    try {
      return await apiRequest(endpoint);
    } catch (error) {
      console.log(`Failed to track order from ${endpoint}:`, error.message);
      continue;
    }
  }
  
  throw new Error(`Could not track order: ${trackingId}`);
};