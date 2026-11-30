declare module '*.svelte' {
  import type { Component } from 'svelte';

  const component: Component;

  export default component;
}

// https://stackoverflow.com/questions/64194571
// https://www.reddit.com/r/sveltejs/comments/vtirmk/
// https://github.com/sveltejs/language-tools/issues/1556
// declare module '*.svelte'
