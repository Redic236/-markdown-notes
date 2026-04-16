import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { NoteProvider } from './contexts/NoteContext';
import { ToastContainer } from './components/common/Toast';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <NoteProvider>
      <App />
      <ToastContainer />
    </NoteProvider>
  </React.StrictMode>,
);
