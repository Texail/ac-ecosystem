// src/services/api/base.js
class ApiClient {
  constructor(baseConfig = {}) {
    this.baseConfig = baseConfig;
  }

  async request(url, options = {}) {
    const config = {
      ...this.baseConfig,
      ...options,
      headers: {
        ...this.baseConfig.headers,
        ...options.headers
      }
    };

    try {
      console.log(`API Request: ${url}`, config);
      
      const response = await fetch(url, config);
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }
      
      const data = await response.json();
      console.log(`API Response: ${url}`, data);
      
      return data;
      
    } catch (error) {
      console.error(`API Error: ${url}`, error);
      throw error;
    }
  }

  get(url, options = {}) {
    return this.request(url, { ...options, method: 'GET' });
  }

  post(url, data, options = {}) {
    return this.request(url, {
      ...options,
      method: 'POST',
      body: JSON.stringify(data),
      headers: {
        'Content-Type': 'application/json',
        ...options.headers
      }
    });
  }
}

export default ApiClient;