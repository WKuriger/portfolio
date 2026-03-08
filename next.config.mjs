/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Allows loading images from any https source.
    // Add specific domains here if you want to restrict it.
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
};

export default nextConfig;
