/** @type {import('next').NextConfig} */
const nextConfig = {
  // Página 404 propia: hace falta porque cada idioma tiene su layout raíz
  experimental: { globalNotFound: true },
};

export default nextConfig;
