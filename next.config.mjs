/** @type {import('next').NextConfig} */
const isStaticExport = process.env.STATIC_EXPORT === '1'

const nextConfig = {
  // Same URL shape in `npm run dev` and static export (`/about/`). Helps Apache + avoids “page won’t open” mismatches.
  trailingSlash: true,
  ...(isStaticExport ? { output: 'export' } : {}),
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
}

export default nextConfig
