/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Static HTML for GitHub Pages. Pages cannot set HTTP headers, so the
  // template's headers() block was dropped; referrer policy is set in layout metadata.
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
