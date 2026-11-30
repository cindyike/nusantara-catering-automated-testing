import { defineConfig } from "cypress";

export default defineConfig({
  env: {
    testEmail: process.env.CYPRESS_TEST_EMAIL,
    testPassword: process.env.CYPRESS_TEST_PASSWORD,
  },
  e2e: {
    baseUrl: "http://localhost:3000",
    testIsolation: false,
    setupNodeEvents(on, config) {
      return config;
    },
  },
});