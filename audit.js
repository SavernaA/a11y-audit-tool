const { chromium } = require('playwright');
const { AxeBuilder } = require('@axe-core/playwright');

const url = process.argv[2];

if (!url) {
    console.log('Please provide a URL to audit');
    console.log('Example: node audit.js https://example.com');
    process.exit(1);
}

async function runAudit(url) {
    console.log('\nStarting accessibility audit for:', url);
    console.log('================================================\n');

    const browser = await chromium.launch({ headless: true });
    const context = await browser.newContext();
    const page = await context.newPage();

    console.log('Loading page...');
    await page.goto(url, { waitUntil: 'networkidle' });
    console.log('Page loaded\n');

    console.log('Running accessibility checks...\n');
    const results = await new AxeBuilder({ page }).analyze();

    const violations = results.violations;

    if (violations.length === 0) {
        console.log('PASS: No accessibility violations found');
    } else {
        console.log(`FAIL: Found ${violations.length} accessibility violation(s):\n`);

        violations.forEach((violation, index) => {
            console.log(`${index + 1}. ${violation.id}`);
            console.log(`   Impact: ${violation.impact}`);
            console.log(`   Description: ${violation.description}`);
            console.log(`   How to fix: ${violation.helpUrl}`);
            console.log(`   Elements affected: ${violation.nodes.length}`);
            console.log('');
        });
    }

    console.log('================================================');
    console.log('AUDIT SUMMARY');
    console.log('================================================');
    console.log(`URL audited:      ${url}`);
    console.log(`Total violations: ${violations.length}`);
    console.log(`Passes:           ${results.passes.length}`);
    console.log(`Incomplete:       ${results.incomplete.length}`);

    await browser.close();
}

runAudit(url).catch(console.error);
