import { createRoot } from 'react-dom/client';
import { SimpleCountyMap } from './SimpleCountyMap.js';
import { jsx } from 'react/jsx-runtime';
createRoot(document.getElementById('root')).render(jsx(SimpleCountyMap, {}));
