/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    return [
      {
        // Clickjacking guard: only this site and the portfolio may frame it.
        source: "/:path*",
        headers: [
          {
            key: "Content-Security-Policy",
            value: "frame-ancestors 'self' https://portfolio-n-lilac.vercel.app",
          },
        ],
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'http://localhost:3001/api/:path*',
      },
    ];
  },
};

module.exports = nextConfig;
