Playwright Order Flow E2E Test

This project contains an end-to-end UI automation test built with Playwright and TypeScript.
It validates a complete purchase flow on saucedemo.com using the Page Object Model (POM) architecture.

The test simulates a real user journey: logging into the application, sorting products by price (high to low), adding a product to the cart, completing the checkout process, and verifying that the order is successfully placed.

All page locators and business logic are encapsulated inside a single Page Object class (OrderFlow), which exposes a run() method to execute the entire flow.
This approach keeps tests clean, readable, and easy to maintain.

The test finishes by asserting the presence of the confirmation message:

“Thank you for your order!”

Test credentials are provided by the demo application:

Username: standard_user

Password: secret_sauce

Tech stack: Playwright, TypeScript, Node.js
Pattern: Page Object Model (POM)


Run Tests:
npm install
npx playwright install
npx playwright test
