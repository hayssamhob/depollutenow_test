/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Enable static exports for static site generation
  output: 'export',
  // Optional: Add a trailing slash to all paths
  trailingSlash: true,
  // Enable images from Luma
  images: {
    unoptimized: true,
    domains: ['lu.ma'],
  },
  // Enable Webpack 5
  webpack: (config) => {
    // Important: return the modified config
    return config;
  },
};

module.exports = nextConfig;
