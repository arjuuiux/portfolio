/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false, // the page's own scripts drive the DOM; avoid double-invoked effects
  poweredByHeader: false,
};
export default nextConfig;
