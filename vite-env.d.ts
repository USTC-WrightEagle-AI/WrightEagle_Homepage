/// <reference types="vite-plugin-svgr/client" />

declare module "*&as=picture" {
  const picture: import("imagetools-core").Picture;
  export default picture;
}
