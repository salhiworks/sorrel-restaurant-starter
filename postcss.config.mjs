/**
 * Tailwind CSS for production builds. `npm run build` uses webpack (Hostinger's
 * build servers can't run Turbopack for Next.js 16.3.3+), and webpack ignores the
 * `turbopack` rules in next.config.mjs, so Tailwind runs here through PostCSS.
 */
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
}

export default config
