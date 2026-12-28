import { readFileSync } from "node:fs"
import sitemap from "@astrojs/sitemap"
import tailwindcss from "@tailwindcss/vite"
import { defineConfig, fontProviders } from "astro/config"

const font = (name: string, cssVariable: `--${string}`, family: string, subsets: string[], fallbacks: string[]) => {
  const folder = `./node_modules/@fontsource-variable/${family}`
  const css = readFileSync(`${folder}/index.css`, "utf8")
  const variants = subsets.flatMap((subset) => {
    const file = `${family}-${subset}-wght-normal.woff2`
    const range = css.split("@font-face").find((face) => face.includes(`/${file}`))?.match(/unicode-range: ([^;]+)/)
    if (!range) return []
    return [{ src: [`${folder}/files/${file}`] as [string], weight: css.match(/font-weight: ([\d ]+)/)![1], style: "normal" as const, unicodeRange: range[1].split(", ") as [string, ...string[]] }]
  })
  return {
    provider: fontProviders.local(),
    name,
    cssVariable,
    fallbacks,
    display: "swap" as const,
    options: { variants: variants as [(typeof variants)[number], ...typeof variants] },
  }
}

export default defineConfig({
  site: process.env.SITE_URL ?? "https://unstuck.kiron.dev",
  base: process.env.BASE_PATH ?? "/",
  trailingSlash: "always",
  integrations: [sitemap()],
  markdown: { syntaxHighlight: false },
  prefetch: { prefetchAll: true, defaultStrategy: "hover" },
  fonts: [
    font("Onest", "--font-onest", "onest", ["latin"], ["ui-sans-serif", "system-ui", "sans-serif"]),
    font("Gabarito", "--font-gabarito", "gabarito", ["latin"], ["ui-sans-serif", "system-ui", "sans-serif"]),
    font("JetBrains Mono", "--font-jetbrains", "jetbrains-mono", ["extra", "latin"], ["ui-monospace", "SF Mono", "Menlo", "monospace"]),
  ],
  vite: { build: { assetsInlineLimit: 0 }, plugins: [tailwindcss()] },
})
