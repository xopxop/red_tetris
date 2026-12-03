import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { SocketProvider } from './components/useSocket';
import { StoreProvider } from './components/useStore.js';
import App from './components/app';
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SocketProvider>
      <StoreProvider>
        <App />
      </StoreProvider>
    </SocketProvider>
  </StrictMode>
)

