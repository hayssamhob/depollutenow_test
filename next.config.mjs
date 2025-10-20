/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable React strict mode for better development experience
  reactStrictMode: true,
  
  // TypeScript and ESLint configuration
  typescript: {
    // Temporarily ignore type errors during build (fix gradually)
    ignoreBuildErrors: false,
  },
  
  eslint: {
    // Run ESLint during builds
    ignoreDuringBuilds: false,
  },

  // Internationalization configuration
  i18n: {
    locales: ['en', 'fr', 'es', 'ar'],
    defaultLocale: 'en',
    localeDetection: true,
  },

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
