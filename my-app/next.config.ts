import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "fakestoreapi.com",
        pathname: "/img/**", // cho phép tất cả ảnh trong thư mục /img/
      },
    ],
  },
};

export default nextConfig;
