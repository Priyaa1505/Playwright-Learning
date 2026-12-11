---
name: write-playwright-test
description: Write and verify a Playwright test for a user flow. Use when asked to add or fix a Playwright test.
---

# Write and verify a Playwright test

1. Ask for or confirm: the URL, the user flow, and the expected result.
2. If a browser tool is available, open the page and look at it before writing locators.
3. Reuse the Page Objects in pages/. Add new locators there, not in the test.
4. Locator order: getByRole, getByLabel, getByText, getByPlaceholder, getByTestId, CSS last.
5. Never use waitForTimeout. Read credentials and URLs from process.env.
6. One behavior per test. Every test ends with an assertion that would fail if the app broke.
7. Run the test with npx playwright test <file>. Fix failures and run again.
8. Finish with a short list of any assertion that could pass on a broken app.