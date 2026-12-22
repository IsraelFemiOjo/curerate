/** @type {import('next').NextConfig} */
const nextConfig = {
  // "export" turns the whole site into plain HTML files,
  // so it can be hosted free on GitHub Pages.
  output: 'export',
  // On GitHub Pages the site lives at /curerate, so every link needs that prefix.
  // GitHub sets PAGES_BASE_PATH when it builds; on your laptop it stays empty.
  basePath: process.env.PAGES_BASE_PATH || '',
};

export default nextConfig;
