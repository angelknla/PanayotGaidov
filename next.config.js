module.exports = {
  reactStrictMode: true,
  experimental: {
    globalNotFound: true,
  },
  redirects: async () => [{ source: '/', destination: '/en', permanent: true }],
  headers: async () => [
    {
      source: '/cv/:file',
      headers: [
        { key: 'Cache-Control', value: 'public, max-age=3600, stale-while-revalidate=86400' },
      ],
    },
  ],
  images: {
    formats: ['image/webp'],
    deviceSizes: [384, 480, 640, 750, 828, 1080, 1200, 1440, 1920, 2560, 3000],
    imageSizes: [16, 32, 48, 64, 96, 128, 256],
    qualities: [75, 80, 85, 90],
    maximumResponseBody: 5 * 1024 * 1024,
  },
  compress: true,
};
