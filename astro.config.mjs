import { defineConfig } from "astro/config";

import react from "@astrojs/react";

export default defineConfig({
  site: "https://astronordic.lat",
  devToolbar: { enabled: false },
  integrations: [react()],
});