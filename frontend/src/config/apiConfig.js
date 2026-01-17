// API Configuration
const API_CONFIG = {
  development: {
    baseURL: 'http://localhost:5000',
    timeout: 10000,
  },
  production: {
    baseURL: process.env.REACT_APP_API_URL || 'https://api.relief-system.com',
    timeout: 10000,
  },
};

const currentEnv = process.env.NODE_ENV || 'development';
const config = API_CONFIG[currentEnv];

export default config;
