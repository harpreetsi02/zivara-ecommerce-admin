/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: "http://3.110.151.27/api/:path*",
      },
    ];
  },
};

export default nextConfig;
