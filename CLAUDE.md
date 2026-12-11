# Playwright test rules

- Language: TypeScript. Tests live in tests/, page objects in pages/.
- Existing page objects: LoginPage, InventoryPage, CartPage, CheckoutPage. Reuse them.
  Add new locators and methods there, not in the test.
- Locator order: getByRole, getByLabel, getByText, getByPlaceholder, getByTestId, CSS last.
- Never use waitForTimeout. Use web-first assertions.
- One behavior per test. Every test ends with a real assertion.
- Read URLs and credentials from process.env. Never hardcode them. Never read or print .env.
- Keep assertions in tests, locators and actions in page objects.
- Tests that need a logged-in user start from the saved session. Login tests start logged out
  with test.use({ storageState: { cookies: [], origins: [] } }).
- After writing or changing a test, run it with `npx playwright test <file>` and fix failures.