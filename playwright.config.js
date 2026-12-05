// @ts-check
import { defineConfig , devices} from '@playwright/test';

const config = defineConfig({
  testDir: './tests',
  timeout: 60 * 1000,
  expect: {
    timeout:5000
  },
  reporter: 'html',

  use: {
    browserName: 'chromium',
    // browserName: 'firefox',
    // browserName: 'webkit',
    //-------------------------------------------------
    //Instead of using headless and headful mode in command line, we can use it here in config file
    // headless: true,
    headless: false,
  },
});

export default config;