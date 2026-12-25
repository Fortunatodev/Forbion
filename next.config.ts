import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  // Vídeos, pôsteres e o script do título têm a versão no nome (-v1): podem ficar um ano no navegador.
  // Arquivo novo = nome novo. Sem isto a Vercel serve /public com max-age=0.
  async headers() {
    const umAno = [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }];
    return [
      { source: "/m/:arquivo*", headers: umAno },
      { source: "/felpudo-v1.js", headers: umAno },
      { source: "/og-home-v1.png", headers: umAno },
    ];
  },
};

export default nextConfig;
