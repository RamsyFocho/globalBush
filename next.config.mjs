/** @type {import('next').NextConfig} */
import createNextIntlPlugin from "next-intl/plugin"
const withNextIntl = createNextIntlPlugin();
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  experimental: {
    // allowedDevOrigins: ['*'], // add your domain here
  },
  compiler: {
    // Remove all console.* calls in production builds
    // removeConsole: process.env.NODE_ENV === 'production',
  },
}

export default withNextIntl(nextConfig)
