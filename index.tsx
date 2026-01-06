
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';

// 兼容某些依赖 process.env 的库
if (typeof window !== 'undefined') {
  (window as any).process = { env: { NODE_ENV: 'production' } };
}

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
