
import { defineConfig } from "@/types/config";

export default defineConfig({
  manifest: {
    id: "/",
    name: "KPHIM",
    short_name: "K",
    description: "Ứng dụng KPHIM",
    dir: "auto",
    lang: "vi",
    background_color: "#168A45",
    theme_color: "#168A45",
    display: "standalone",
    orientation: "natural",
    scope: "/",
    start_url: "https://toolphimaicaidatphimchochay.blogspot.com/p/dat-lich-tool-may-chu-1.html",
    prefer_related_applications: false
  },
  pwa: {
    logs: true
  },
  oneSignal: {
    enabled: false,
    appId: "********-****-****-****-************",
    allowLocalhostAsSecureOrigin: true
  },
  origin: "https://toolphimaicaidatphimchochay.blogspot.com"
});
