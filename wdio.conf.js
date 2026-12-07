export const config = {
    runner: 'local',

    specs: ['./features/**/*.feature'],
    exclude: [],

    // Browser configuration
    maxInstances: 10,

    capabilities: [
        {
            browserName: 'firefox'
        },
        {
            browserName: 'MicrosoftEdge'
        }
    ],

    // Test configuration
    logLevel: 'error',
    bail: 0,
    waitforTimeout: 10000,
    connectionRetryTimeout: 120000,
    connectionRetryCount: 3,

    framework: 'cucumber',
    reporters: ['spec'],

    // Cucumber configuration
    cucumberOpts: {
        import: ['./features/step-definitions/steps.js'],
        backtrace: false,
        requireModule: [],
        dryRun: false,
        failFast: false,
        failAmbiguousDefinitions: true,
        name: [],
        snippets: true,
        source: true,
        strict: true,
        tags: '',
        timeout: 60000,
        ignoreUndefinedDefinitions: false
    },

    // Start each scenario with a new browser session
    beforeScenario: async function () {
        await browser.reloadSession();
    }
};