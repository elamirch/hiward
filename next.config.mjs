/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },

  experimental: {
    fontLoaders: [
      { loader: 'next/font/local', options: { adjustFontFallback: true } }
    ],
  }
 
}

export default nextConfig
