/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  images: {
    remotePatterns: [
      {
        protocol: 'http',
        hostname: '192.168.100.15',
        port: '1337',
        pathname: '/**',
      },
      // You can add other domains here as well
    ],
  },
};

module.exports = nextConfig;