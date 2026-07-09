/// <reference types="vite/client" />

// Vite handles static asset imports (png, svg, etc.) as URL strings. Declare
// the ones we use here so `import logo from './logo.png'` typechecks.
declare module '*.png' {
  const src: string;
  export default src;
}

declare module '*.svg' {
  const src: string;
  export default src;
}
