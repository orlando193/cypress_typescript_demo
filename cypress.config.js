const { defineConfig } = require('cypress');

module.exports = defineConfig({
  e2e: {
    supportFile: 'cypress/support/e2e.ts',
    specPattern: 'cypress/e2e/**/*.spec.ts',
    setupNodeEvents(on, config) {
      // Event listeners or setup logic
    },
	waitForNetworkIdle: true,
	chromeWebSecurity: false,
    baseUrl: 'https://www.saucedemo.com/',
    viewportWidth: 1000,
    viewportHeight: 660,
    reporter: 'mochawesome', 
    reporterOptions: {
      reportDir: 'cypress/reports',
      overwrite: false,
      html: true,
      json: true,
    },
  },
});