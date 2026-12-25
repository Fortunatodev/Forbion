import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  // Tudo em /public/m, o script do título e a imagem de compartilhamento têm a versão no nome (-v1): podem ficar
  // um ano no navegador. Arquivo que muda depois de publicado = nome novo (-v2), nunca o mesmo nome. Sem isto a Vercel serve /public com max-age=0.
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
