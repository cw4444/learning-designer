/** @type {import('next').NextConfig} */
const nextConfig = {
  // Allow larger request bodies for .docx uploads (5 MB)
  experimental: {
    serverActions: {
      bodySizeLimit: '5mb',
    },
  },
}

module.exports = nextConfig
