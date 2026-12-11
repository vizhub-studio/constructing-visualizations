import { createRoot } from 'react-dom/client';
import { TreeOfWorldCountries } from './TreeOfWorldCountries.js';
import { jsx } from 'react/jsx-runtime';
createRoot(document.getElementById('root')).render(jsx(TreeOfWorldCountries, {}));
