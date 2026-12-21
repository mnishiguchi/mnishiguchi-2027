const fs = require("node:fs");
const { chromium, defineConfig } = require("@playwright/test");

const systemChromium = [
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
].find((path) => fs.existsSync(path));
const useSystemChromium =
  !fs.existsSync(chromium.executablePath()) && Boolean(systemChromium);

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
    launchOptions: useSystemChromium
      ? { executablePath: systemChromium }
      : undefined,
    trace: "retain-on-failure",
  },
  webServer: {
    command:
      "hugo server --bind 127.0.0.1 --port 13139 --baseURL http://127.0.0.1:13139/ --disableFastRender",
    url: "http://127.0.0.1:13139/",
    reuseExistingServer: !process.env.CI,
    timeout: 30_000,
  },
});
