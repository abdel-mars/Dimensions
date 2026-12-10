/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      // Default locale entry point.
      { source: "/", destination: "/en", permanent: false },
      // Guided journey always enters at 0D.
      {
        source: "/:lang(en|fr|ar)/journey",
        destination: "/:lang/dimension/0d?journey=1",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
