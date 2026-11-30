import { createApp } from 'vue';
import App from './App.vue';

// if (location.href !== 'https://jeniex.github.io/example/') {
//   throw new Error('This script runs only at jeniex.github.io/example');
// }

function createElement(): HTMLDivElement {
  const element = document.createElement('div');
  document.documentElement.append(element);

  return element;
}

createApp(App).mount(createElement());
