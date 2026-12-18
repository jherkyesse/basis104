import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from 'app';
import 'react-virtualized/styles.css';
import 'constants/styles/theme.scss';
import 'constants/styles/size.scss';
import 'constants/styles/common.scss';
import 'constants/styles/grid.scss';
import 'constants/styles/custom.scss';

const root = document.getElementById('root');
if (!root) throw new Error('Missing #root element');

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
