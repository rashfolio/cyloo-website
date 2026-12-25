const { defineConfig } = require("@playwright/test");
module.exports = defineConfig({
  testDir: "tests",
  use: { channel: "chrome", baseURL: "http://127.0.0.1:3187" },
  webServer: {
    command: "npm start -- -H 127.0.0.1 -p 3187",
    url: "http://127.0.0.1:3187",
  },
});
