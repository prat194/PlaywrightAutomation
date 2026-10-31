// @ts-check

import { defineConfig } from '@playwright/test';

export default defineConfig({
    testDir: './tests',

    timeout: 40000,

    expect: {
        timeout: 5000
    },

    reporter: 'html',

    use: {
        browserName: 'chromium',
        headless: false,
        actionTimeout:10000,
        screenshot: 'on',
        trace: 'on'
    }
});