/** @type {import('next').NextConfig} */
const nextConfig = {
  // Os endereços antigos levam à seção correspondente da página única.
  // O /docs (antigo questionário) fica como provisório, caso volte a existir.
  async redirects() {
    return [
      ["/projetos", "/biografia", true],
      ["/publicacoes", "/biografia#producao", true],
      ["/projetos/historiae", "/biografia#historiae", true],
      ["/docs", "/biografia", false],
    ].map(([source, destination, permanent]) => ({
      source,
      destination,
      permanent,
    }));
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lastfm.freetls.fastly.net",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "i.scdn.co",
        port: "",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
