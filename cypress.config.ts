import { defineConfig } from "cypress";

export default defineConfig({
  e2e: {
    baseUrl: "http://localhost:3001",
    testIsolation: false,
    setupNodeEvents(on, config) {
      // Tidak memerlukan konfigurasi tambahan.
    },
  },
});