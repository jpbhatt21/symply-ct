import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
let root = document.getElementById('symply-root') as HTMLElement
const rootStyles = {
  backgroundColor: '#00000000',
  width: '100%',
  height: '100%',
  position: 'fixed',
  pointerEvents: 'none',  
  zIndex: 9999,
  top: 0,
  left: 0,
};
if (!root) {
  root = document.createElement('div');
  root.id = 'symply-root';
  document.body.appendChild(root);
}
Object.assign(root.style, rootStyles);
createRoot(document.getElementById('symply-root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
