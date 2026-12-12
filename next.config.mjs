// The site is hosted on GitHub Pages at https://puneetd05.github.io/PuneetDhaliwal/,
// so production builds live under the /PuneetDhaliwal path. Local dev (`npm run dev`)
// stays at the root: http://localhost:3000
const basePath = process.env.NODE_ENV === "production" ? "/PuneetDhaliwal" : "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: "export", // build plain static files into /out (GitHub Pages can't run a server)
  basePath,
  trailingSlash: true, // /projects/go-kart/ -> projects/go-kart/index.html, which Pages serves cleanly
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath, // read by lib/asset.js for /public files
  },
};

export default nextConfig;
