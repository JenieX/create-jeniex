import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ReactCounter } from './App.tsx';

function createElement(): HTMLDivElement {
  const element = document.createElement('div');
  document.documentElement.append(element);

  return element;
}

createRoot(createElement()).render(
  <StrictMode>
    <ReactCounter />
  </StrictMode>,
);
