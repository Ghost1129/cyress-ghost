// cypress.config.js
const { clerkSetup } = require("@clerk/testing/cypress");
const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      return clerkSetup({ config });
    },
    baseUrl: "https://app.nxtjob.ai",
  },
});
