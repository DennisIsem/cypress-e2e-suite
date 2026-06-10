const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://automationexercise.com",
    video: true,
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});