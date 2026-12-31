const fs = require("node:fs");
const { chromium } = require("@playwright/test");

const systemChromium = [
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
].find((path) => fs.existsSync(path));
const bundled = fs.existsSync(chromium.executablePath());
const executablePath = bundled ? chromium.executablePath() : systemChromium;

module.exports = executablePath ? { executablePath } : {};

if (require.main === module) {
  if (executablePath) {
    console.log("Using browser:", executablePath);
  } else {
    require("node:child_process").execFileSync(
      "npx", ["playwright", "install", "chromium"], { stdio: "inherit" },
    );
  }
}
