/** @type {import('next').NextConfig} */
const nextConfig = {
 reactStrictMode: true,
 async headers() {
  return [{ source: "/:path*", has: [{ type: "host", value: "waitsupport-omega.vercel.app" }], headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }];
 },
};
module.exports = nextConfig;
