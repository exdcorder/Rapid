/** @type {import('next').NextConfig} */
const nextConfig = {
  // Build the whole site as plain static HTML files in /out.
  // No Node server needed: upload /out to any static host.
  output: "export",
  // /menu/ -> out/menu/index.html, which works on every static host.
  trailingSlash: true,
  // Image resizing needs a server, so images are served as they are.
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
