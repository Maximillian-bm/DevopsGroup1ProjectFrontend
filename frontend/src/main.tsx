import './index.css';
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';
import apiService from './api/api';

// Expose the API service on window for quick interactive testing in the browser console.
// In console you can run: apiService.get('/test').then(console.log).catch(console.error)
(window as unknown as { apiService?: typeof apiService }).apiService = apiService;

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
// Test the API service on startup; adjust endpoint as needed
apiService.get('/test')
  .then(data => console.info('startup apiService test response:', data))
  .catch(err => console.warn('startup apiService test failed:', err));
