
import { defineConfig, devices } from '@playwright/test'
import AllureReporter from 'allure-playwright'
import 'dotenv/config'

export default defineConfig({

    testDir: './tests',

    timeout: 60000,

    expect: {
        timeout: 10000
    },

    fullyParallel: true,

    workers: 1,

    retries: 0,

    reporter: [
        ['list'],
        ['html', {
            open: 'never'
        }],
        ['allure-playwright'],

    ],

    use: {

        headless: false,

        viewport: {
            width: 1920,
            height: 1080
        },

        actionTimeout: 15000,

        navigationTimeout: 30000,

        screenshot: 'only-on-failure',

        video: 'retain-on-failure',

        trace: 'retain-on-failure'
    },

    projects: [
        {
            name: 'chromium',

            use: {
                ...devices['Desktop Chrome'],

                viewport: {
                    width: 1920,
                    height: 1080
                }
            }
        }
    ]
})
