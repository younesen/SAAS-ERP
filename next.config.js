/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { domains: ['localhost'] },
  async rewrites() {
    return [
      {
        source: '/erp/:path*',
        destination: 'http://localhost:8080/:path*', // URL directe d'ERPnext
      },
    ];
  },
};

module.exports = nextConfig;