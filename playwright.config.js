const { defineConfig } = require("@playwright/test");

module.exports = defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: "list",
  use: {
    baseURL: "http://127.0.0.1:13139",
    browserName: "chromium",
    headless: true,
    launchOptions: require("./tools/browser.cjs"),
    trace: "retain-on-failure",
  },
  webServer: {
    command:
      "hugo server --renderToMemory --bind 127.0.0.1 --port 13139 --baseURL http://127.0.0.1:13139/ --disableFastRender",
    url: "http://127.0.0.1:13139/",
    reuseExistingServer: !process.env.CI,
    timeout: 30_000,
  },
});
