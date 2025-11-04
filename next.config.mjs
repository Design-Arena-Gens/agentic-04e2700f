/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverActions: {
      allowedOrigins: ["agentic-04e2700f.vercel.app", "localhost:3000"],
    },
  },
};

export default nextConfig;
