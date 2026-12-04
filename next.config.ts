import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/resources/:path*", destination: "/dashboard", permanent: false },
      { source: "/admin/resources/:path*", destination: "/admin", permanent: false },
      { source: "/league/:path*", destination: "/dashboard", permanent: false },
      { source: "/referrals/:path*", destination: "/dashboard", permanent: false },
      { source: "/admin/referrals/:path*", destination: "/admin", permanent: false },
      { source: "/level-two-preview/:path*", destination: "/dashboard", permanent: false },
    ];
  },
  experimental: {
    staleTimes: {
      dynamic: 30,
      static: 180,
    },
    serverActions: {
      bodySizeLimit: "5mb",
    },
  },
};

export default nextConfig;
