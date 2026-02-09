# Accessibility Automation Code Guide

This directory contains the reference implementation (Phase 14) of the accessibility automation framework.

## 1. Setup
Prerequisites: Node.js installed.

```bash
# Install dependencies
npm install

# Install Playwright browsers
npx playwright install chromium
```

## 2. Running Tests
To run the accessibility scan against the mock target page:

```bash
npx playwright test
```

**Note**: The tests are **expected to fail**. This is intentional to demonstrate that the tool correctly catches the accessibility violations present in `app/index.html`.

## 3. Viewing Reports
After running the tests, an HTML report is generated automatically. To open it:

```bash
npx playwright show-report
```

## 4. Key Files
- `app/index.html`: The target page with deliberate defects (Low contrast, missing alt text, etc.).
- `tests/accessibility.spec.ts`: The Playwright test file that uses `@axe-core/playwright`.
- `playwright.config.ts`: Configuration settings.
