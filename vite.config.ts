import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import { VitePWA } from "vite-plugin-pwa";
import { writeFile } from "fs/promises";
import { mcpPlugin } from "@lovable.dev/mcp-js/stacks/supabase/vite";

// Where the panel publishes the site icon (src/lib/faviconPublish.ts).
const PUBLISHED_FAVICON =
  "https://rqpcugvaikhqaeoacuhg.supabase.co/storage/v1/object/public/site-images/branding/favicon.png";
const FAVICON_SIZE = 192;

/** Wraps a PNG as a one-image .ico, for browsers and crawlers that ask for /favicon.ico. */
const pngToIco = (png: Buffer) => {
  const header = Buffer.alloc(22);
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(1, 4); // one image
  header.writeUInt8(FAVICON_SIZE, 6);
  header.writeUInt8(FAVICON_SIZE, 7);
  header.writeUInt16LE(1, 10); // colour planes
  header.writeUInt16LE(32, 12); // bits per pixel
  header.writeUInt32LE(png.length, 14);
  header.writeUInt32LE(22, 18); // image offset
  return Buffer.concat([header, png]);
};

/**
 * Copies the icon published from the panel into the site's own files on every build and returns
 * the upload it came from. Search engines only accept an icon they may index, and the storage
 * address forbids indexing, so the page links /favicon.png; the files already in public/ stay
 * (and "" is returned) when anything fails.
 */
const syncPublishedFavicon = async (env: Record<string, string>): Promise<string> => {
  try {
    const signal = AbortSignal.timeout(8000);
    const key = env.VITE_SUPABASE_PUBLISHABLE_KEY;
    const settings = await fetch(`${env.VITE_SUPABASE_URL}/rest/v1/site_settings?select=favicon_url&limit=1`, {
      headers: { apikey: key, Authorization: `Bearer ${key}` },
      signal,
    });
    if (!settings.ok) return "";
    const rows = (await settings.json()) as { favicon_url: string | null }[];
    const source = rows?.[0]?.favicon_url ?? "";
    if (!source) return "";
    const response = await fetch(PUBLISHED_FAVICON, { signal });
    if (!response.ok) return "";
    const png = Buffer.from(await response.arrayBuffer());
    if (png.length < 24 || png.readUInt32BE(0) !== 0x89504e47) return "";
    if (png.readUInt32BE(16) !== FAVICON_SIZE || png.readUInt32BE(20) !== FAVICON_SIZE) return "";
    await writeFile(path.resolve(__dirname, "public/favicon.png"), png);
    await writeFile(path.resolve(__dirname, "public/favicon.ico"), pngToIco(png));
    return source;
  } catch {
    // Offline build: keep the icon already in public/.
    return "";
  }
};

// https://vitejs.dev/config/
export default defineConfig(async ({ mode, command }) => ({
  define: {
    // The upload the built /favicon.png was copied from; the tab is only repointed when a newer one exists.
    "import.meta.env.VITE_BUILT_FAVICON_SOURCE": JSON.stringify(
      command === "build" ? await syncPublishedFavicon(loadEnv(mode, process.cwd(), "VITE_")) : "",
    ),
  },
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    react(),
    mcpPlugin(),
    mode === "development" && componentTagger(),
    VitePWA({
      registerType: "autoUpdate",
      injectRegister: null,
      filename: "sw.js",
      manifest: false,
      devOptions: { enabled: false },
      workbox: {
        navigateFallback: "/index.html",
        navigateFallbackDenylist: [/^\/~oauth/, /^\/api\//],
        globPatterns: ["**/*.{js,css,html,ico,png,svg,webp,woff,woff2}"],
        maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
        runtimeCaching: [
          {
            urlPattern: ({ request }) => request.mode === "navigate",
            handler: "NetworkFirst",
            options: {
              cacheName: "html-cache",
              networkTimeoutSeconds: 4,
              expiration: { maxEntries: 30, maxAgeSeconds: 60 * 60 * 24 },
            },
          },
          {
            urlPattern: ({ url, sameOrigin }) =>
              sameOrigin && /\.(?:js|css|woff2?)$/.test(url.pathname),
            handler: "CacheFirst",
            options: {
              cacheName: "assets-cache",
              expiration: { maxEntries: 120, maxAgeSeconds: 60 * 60 * 24 * 30 },
            },
          },
          {
            urlPattern: ({ url, sameOrigin }) =>
              sameOrigin && /\.(?:png|jpg|jpeg|webp|avif|svg|ico)$/.test(url.pathname),
            handler: "CacheFirst",
            options: {
              cacheName: "img-cache",
              expiration: { maxEntries: 200, maxAgeSeconds: 60 * 60 * 24 * 30 },
            },
          },
        ],
      },
    }),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
    // Prevent invalid hook call issues by ensuring a single React instance
    dedupe: ["react", "react-dom"],
  },
}));
