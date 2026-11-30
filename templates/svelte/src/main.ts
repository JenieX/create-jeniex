import { mount } from 'svelte';
import App from './App.svelte';

function createElement(): HTMLDivElement {
  const element = document.createElement('div');
  document.documentElement.append(element);

  return element;
}

const app = mount(App, {
  target: createElement(),
});

export default app;
