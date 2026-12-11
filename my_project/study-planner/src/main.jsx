import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './index.css';

// Прибираємо ключі попередньої схеми збереження.
['sp-tasks-v2', 'sp-concepts-v2', 'sp-learned-v2'].forEach((key) => localStorage.removeItem(key));

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
