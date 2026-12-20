import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { homeMetadata, metadataEntries, routeMetadata } from "./src/lib/siteMetadata";

function escapeHtml(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

function routePreviews(): Plugin {
  return {
    name: 'portfolio-route-previews',
    apply: 'build',
    generateBundle: {
      order: 'post',
      handler(_options, bundle) {
        const index = bundle['index.html'];
        if (index?.type !== 'asset' || typeof index.source !== 'string') return;
        const shell = index.source;

        for (const [route, metadata] of Object.entries({ '/': homeMetadata, ...routeMetadata })) {
          const entries = metadataEntries(metadata);
          let html = shell.replace(/<title>[^<]*<\/title>/, () => `<title>${escapeHtml(metadata.title)}</title>`);
          for (const [name, content] of Object.entries(entries)) {
            const attribute = name.startsWith('og:') ? 'property' : 'name';
            const tag = new RegExp(`<meta\\s+${attribute}="${name}"\\s+content="[^"]*"\\s*\\/?>`);
            html = html.replace(tag, () => `<meta ${attribute}="${name}" content="${escapeHtml(content)}" />`);
          }
          html = html.replace(/<link rel="canonical" href="[^"]*"\s*\/?>/, () => `<link rel="canonical" href="${escapeHtml(entries['og:url'])}" />`);
          if (route === '/') index.source = html;
          else this.emitFile({ type: 'asset', fileName: `${route.slice(1)}/index.html`, source: html });
        }
      },
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(() => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react(), routePreviews()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
