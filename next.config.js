/** @type {import('next').NextConfig} */
module.exports = {
  async redirects() {
    return [
      {
        source: "/cv/mystery-stealth-start-up",
        destination: "/cv/hutora",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return [
      // The Pal page is a standalone static page in public/pal/.
      { source: "/pal", destination: "/pal/index.html" },
      { source: "/pal/", destination: "/pal/index.html" },
    ];
  },
};
