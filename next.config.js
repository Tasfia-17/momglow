/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'yce-us.s3-accelerate.amazonaws.com' },
      { protocol: 'https', hostname: 'yce-api-01.makeupar.com' },
      { protocol: 'https', hostname: 'images.unsplash.com' },
    ],
  },
}

module.exports = nextConfig
