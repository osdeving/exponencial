import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import '@fontsource/anton/latin-400.css';
import '@fontsource-variable/inter';
import '@fontsource-variable/jetbrains-mono';
import 'katex/dist/katex.min.css';
import App from './App.tsx';
import { Updates } from './app/Install.tsx';
import './index.css';

// Ponto de entrada do frontend: entrega o controle da div #root para o React.
createRoot(document.getElementById('root')!).render(
  <><StrictMode>
    <App />
  </StrictMode><Updates/></>,
);
