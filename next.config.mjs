/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      // Short, shareable invite link (cubecrafter.app/invite). Also resolves the
      // 404 Google reported after picking "/invite" out of the page's command text.
      // Temporary (307) so the destination can change without browsers caching it.
      {
        source: "/invite",
        destination: "https://discord.com/oauth2/authorize?client_id=1197268536918278236",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
