import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import * as path from 'path';

test.describe('Accessibility Audit', () => {

    test('should detect WCAG violations on the test page', async ({ page }, testInfo) => {
        // Navigate to the local file
        const filePath = path.join(__dirname, '../app/index.html');
        await page.goto(`file://${filePath}`);

        // Wait for content to load
        await page.waitForLoadState('domcontentloaded');

        // Run Axe Analysis
        const accessibilityScanResults = await new AxeBuilder({ page })
            .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
            .analyze();

        // Log the number of violations found
        console.log(`\nFound ${accessibilityScanResults.violations.length} accessibility violations.\n`);

        // Attach report to test results
        await testInfo.attach('accessibility-scan-results', {
            body: JSON.stringify(accessibilityScanResults.violations, null, 2),
            contentType: 'application/json'
        });

        // Detailed Console Logging for Debugging
        if (accessibilityScanResults.violations.length > 0) {
            console.log('--- Violation Details ---');
            accessibilityScanResults.violations.forEach((violation, i) => {
                console.log(`${i + 1}. [${violation.impact}] ${violation.id}: ${violation.help}`);
                console.log(`   Help URL: ${violation.helpUrl}`);
                console.log(`   Nodes impacted: ${violation.nodes.length}`);
                violation.nodes.forEach(node => {
                    console.log(`     - Selector: ${node.target}`);
                });
                console.log('-------------------------');
            });
        }

        // Assert that there are NO violations (This is expected to FAIL for demonstration)
        expect.soft(accessibilityScanResults.violations.length, 'There should be no accessibility violations').toBe(0);
    });

});
