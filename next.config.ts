import type { NextConfig } from 'next'
const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'alizetemizlik.com.tr',
        pathname: '/wp-content/uploads/**',
      },
    ],
  },
}
export default nextConfig
