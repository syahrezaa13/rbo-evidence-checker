/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',  // Mengoptimalkan build untuk production
  eslint: {
    ignoreDuringBuilds: true, // Abaikan error ESLint saat build
  },
  typescript: {
    ignoreBuildErrors: true, // Abaikan error TypeScript saat build
  },
}

module.exports = nextConfig