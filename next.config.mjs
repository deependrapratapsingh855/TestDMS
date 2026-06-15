/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['@dms/shared'],
  experimental: {
    typedRoutes: true
  }
};

export default nextConfig;
