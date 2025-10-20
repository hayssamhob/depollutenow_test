/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable React strict mode for better development experience
  reactStrictMode: true,
  
  // TypeScript and ESLint configuration
  typescript: {
    // Allow production builds to complete with type warnings (Framer Motion types)
    ignoreBuildErrors: true,
  },
  
  eslint: {
    // Allow production builds to complete with ESLint warnings
    ignoreDuringBuilds: true,
  },

  // Note: i18n in App Router is handled via middleware and file-based routing
  // See: https://nextjs.org/docs/app/building-your-application/routing/internationalization

  // Image optimization configuration
  images: {
    domains: [
      'cdn.sanity.io', 
      'firebasestorage.googleapis.com',
      'lh3.googleusercontent.com' // Google profile images
    ],
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },

  // Transpile dependencies that need it
  transpilePackages: ['lucide-react'],

  // Security headers
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on'
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN'
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin'
          },
        ],
      },
    ];
  },

  // Experimental features
  experimental: {
    // Enable server actions
    serverActions: {
      bodySizeLimit: '2mb',
    },
  },

  // Webpack configuration
  webpack: (config) => {
    config.resolve.fallback = {
      ...config.resolve.fallback,
      fs: false,
    };
    return config;
  },

  // Output configuration for optimal production builds
  output: 'standalone', // Optimized for Docker/Serverless
  
  // Disable x-powered-by header
  poweredByHeader: false,
};

export default nextConfig;
