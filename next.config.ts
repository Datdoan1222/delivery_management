import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  typedRoutes: true, // Now stable!
  cacheComponents: true,
  images: {
    remotePatterns: [
      new URL('http://localhost:8000/**'),
      new URL('http://localhost:8001/**'),
      new URL('https://api-test-giaonhanh.thomi.com.vn/**'),
      new URL('https://api.giaonhanhvn.thomi.com.vn/**'),
    ],
  },
  // cacheComponents: true, // cache components để tăng performance
  experimental: {
    authInterrupts: true,
    serverActions: {
      bodySizeLimit: '50mb',
    },
  },
  logging: {
    fetches: {
      fullUrl: true,
    },
  },
};

export default nextConfig;
