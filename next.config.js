/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'pet-sellers-api.onrender.com',
        pathname: '/sellers/getimage/**',
      },
    ],
  },
};

module.exports = nextConfig;
