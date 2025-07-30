// /** @type {import('next').NextConfig} */
// const nextConfig = {
//   images: {
//     remotePatterns: [
//       {
//         protocol: 'https',
//         hostname: 'images.unsplash.com',
//         port: '',
//         pathname: '/**',
//          minimumCacheTTL: 86400, // Cache images for 1 day
//       },
//       {
//         protocol: 'https',
//         hostname: 'encrypted-tbn0.gstatic.com',
//         port: '',
//         pathname: '/**',
//       },
//     ],
//   },
  
//   eslint: {
//     ignoreDuringBuilds: true,
//   },
// }

// module.exports = nextConfig

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'encrypted-tbn0.gstatic.com',
        port: '',
        pathname: '/**',
      },
    ],
    // Global image optimization settings
    formats: ['image/webp'], // Serve WebP by default
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840], // Responsive breakpoints
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384], // For layout shifts prevention
    minimumCacheTTL: 86400, // Cache all optimized images for 1 day
    dangerouslyAllowSVG: false, // Disable SVG optimization for security
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  
  // Build optimizations
  compress: true, // Enable gzip compression
  swcMinify: true, // Use Rust-based minifier (faster than Terser)
  productionBrowserSourceMaps: false, // Disable source maps in production
  
  // Security headers
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on'
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload'
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block'
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN'
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()'
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin'
          }
        ],
      },
    ];
  },
  
  // ESLint config (consider fixing errors rather than ignoring)
  eslint: {
    ignoreDuringBuilds: true, // Only use during development
  },
  
  // Enable React strict mode
  reactStrictMode: true,
  
  // Custom webpack config for bundle optimization
  webpack: (config, { isServer }) => {
    if (!isServer) {
      // Split chunks more aggressively for client
      config.optimization.splitChunks = {
        chunks: 'all',
        maxSize: 244 * 1024, // 244KB
      };
    }
    
    return config;
  }
}

module.exports = nextConfig