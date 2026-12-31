import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Contact details moved to the About page. Keep old links working.
  async redirects() {
    return [{ source: "/contact", destination: "/about#contact", permanent: false }];
  },
};

export default nextConfig;
