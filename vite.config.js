import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), cspPlugin()],
  base: "/FirstTimeErmer/",
});
// See documentation forto see what this plugin does.
// https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP
// csp variable sets the limitations, twitch is the only external source
const csp =
  "default-src 'self'; script-src 'self'; " +
  " style-src 'self' 'unsafe-inline'; " +
  "font-src 'self'; img-src 'self' data:; " +
  "connect-src 'self' wss://irc-ws.chat.twitch.tv; " +
  "object-src 'none'; base-uri 'none'; form-action 'none'; frame-src 'none'";

function cspPlugin() {
  return {
    name: "csp",
    apply: "build",
    transformIndexHtml(html) {
      return html.replace(
        '<meta charset="UTF-8" />',
        `<meta charset="UTF-8" />\n    ` +
          `<meta http-equiv="Content-Security-Policy" content="${csp}" />\n    ` +
          `<meta name="referrer" content="strict-origin-when-cross-origin" />`,
      );
    },
  };
}
