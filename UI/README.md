# UI Automation Framework Documentation

## Overview

This project is a Playwright-based end-to-end UI test automation framework for a sample e-commerce web application. It is organized using a layered architecture that separates test scenarios, page interactions, reusable flows, selectors, data, logging, and evidence collection.

The framework is designed to be:

- Maintainable through the Page Object Model (POM)
- Flexible through data-driven test inputs
- Traceable through structured logging and attachments
- Scalable by reusing common workflows

---

## Architecture Summary

The automation suite follows a modular structure:

1. Test files define the business scenario.
2. Flow classes orchestrate multi-step user journeys.
3. Page classes encapsulate UI actions for each page.
4. Locator classes centralize selectors.
5. Test data is kept in JSON files.
6. Logging and evidence are injected through custom Playwright fixtures.

This separation makes the suite easier to read, extend, and debug.

---

## Project Structure

```text
UI/
├── Config/
├── Flows/
├── Locators/
├── loggingFixture/
├── logsrc/
├── pages/
├── screenshots/
├── test-data/
├── tests/
├── utils/
├── package.json
├── playwright.config.ts
└── .env
```

### Folder-by-folder explanation

#### 1. Config

Purpose: Holds configuration helpers and secret retrieval logic.

Key file:
- [Config/Secrets.ts](Config/Secrets.ts)

Responsibilities:
- Loads environment variables from the `.env` file
- Reads sensitive data such as payment card numbers securely
- Provides reusable helper methods for configuration access

#### 2. Flows

Purpose: Contains reusable business workflows that span multiple pages.

Key file:
- [Flows/AddtoCartFlow.ts](Flows/AddtoCartFlow.ts)

Responsibilities:
- Represents a real user journey, such as searching for products and adding them to the cart
- Coordinates several page objects into one workflow
- Keeps tests shorter and clearer

#### 3. Locators

Purpose: Centralizes all UI element selectors.

Key file:
- [Locators/locators.ts](Locators/locators.ts)

Responsibilities:
- Stores Playwright locators for pages and components
- Avoids selector duplication across the project
- Makes UI updates easier because only one file needs to change

#### 4. loggingFixture

Purpose: Extends Playwright test fixtures with logging and evidence functionality.

Key files:
- [loggingFixture/artifacts.ts](loggingFixture/artifacts.ts)
- [loggingFixture/diagnose-log.ts](loggingFixture/diagnose-log.ts)

Responsibilities:
- Adds custom `log` and `evidence` fixtures into each test
- Attaches logs and artifacts to test reports
- Provides correlation IDs for tracing requests and events

#### 5. logsrc

Purpose: Contains the logger implementation.

Key file:
- [logsrc/logger.ts](logsrc/logger.ts)

Responsibilities:
- Creates the logging system using Winston
- Redacts sensitive values such as card numbers, CVV, passwords, and tokens
- Formats logs for console output and structured test attachments

#### 6. pages

Purpose: Implements the Page Object Model for UI screens.

Key files:
- [pages/HomePage.ts](pages/HomePage.ts)
- [pages/CartPage.ts](pages/CartPage.ts)
- [pages/CheckoutPage.ts](pages/CheckoutPage.ts)
- [pages/PaymentPage.ts](pages/PaymentPage.ts)

Responsibilities:
- Encapsulates page-specific actions
- Hides raw Playwright interactions behind higher-level methods
- Makes tests readable and maintainable

#### 7. test-data

Purpose: Stores static input data used by the tests.

Key files:
- [test-data/cart-items.json](test-data/cart-items.json)
- [test-data/checkout-details.json](test-data/checkout-details.json)
- [test-data/card-details.json](test-data/card-details.json)
- [test-data/search-keys.json](test-data/search-keys.json)

Responsibilities:
- Keeps test data separate from test logic
- Makes it easy to update data without changing code
- Supports data-driven testing concepts

#### 8. tests

Purpose: Holds the actual automated test cases.

Key files:
- [tests/MultipleOrdersTest.spec.ts](tests/MultipleOrdersTest.spec.ts)
- [tests/PaymentFailureTest.spec.ts](tests/PaymentFailureTest.spec.ts)

Responsibilities:
- Defines end-to-end scenarios
- Uses flows and page objects rather than embedding all actions in the test body
- Focuses on business behavior and expected outcomes

#### 9. utils

Purpose: Stores reusable helper functions.

Key file:
- [utils/Functions.ts](utils/Functions.ts)

Responsibilities:
- Provides generic utility helpers such as screenshot capture
- Keeps common actions reusable across test files

---

## Core Design Patterns Used

### 1. Page Object Model (POM)

Each page of the application has its own class:

- Home page actions are handled in [pages/HomePage.ts](pages/HomePage.ts)
- Cart page actions are handled in [pages/CartPage.ts](pages/CartPage.ts)
- Checkout page actions are handled in [pages/CheckoutPage.ts](pages/CheckoutPage.ts)
- Payment page actions are handled in [pages/PaymentPage.ts](pages/PaymentPage.ts)

This pattern improves maintainability by keeping UI interaction logic in one place.

### 2. Flow-Based Organization

Reusable multi-step business flows are placed in [Flows/AddtoCartFlow.ts](Flows/AddtoCartFlow.ts). This allows the tests to remain high-level and scenario-focused.

### 3. Centralized Selectors

The framework avoids hardcoded selectors in tests and page objects. Instead, they are stored in [Locators/locators.ts](Locators/locators.ts).

### 4. Data-Driven Test Inputs

Test data is loaded from JSON files in [test-data](test-data), which makes test scenarios easier to maintain and adapt.

### 5. Logging and Evidence Collection

The project uses custom fixtures in [loggingFixture/diagnose-log.ts](loggingFixture/diagnose-log.ts) and [loggingFixture/artifacts.ts](loggingFixture/artifacts.ts) to attach logs, screenshots, and structured evidence to each test run.

---

## Test Execution Flow

A typical test follows this flow:

1. The test file is executed.
2. The custom fixtures initialize logging, correlation IDs, and evidence objects.
3. The test creates page object instances.
4. A flow class may orchestrate a sequence of actions across pages.
5. The page objects interact with the UI using centralized locators.
6. Assertions verify the expected outcome.
7. Logs and screenshots are attached to the test report.

### Example scenario: adding products and placing an order

The test in [tests/MultipleOrdersTest.spec.ts](tests/MultipleOrdersTest.spec.ts) does the following:

- Opens the home page
- Adds multiple products to the cart through the flow
- Opens the cart page
- Verifies the total price
- Removes an item
- Captures screenshots as evidence

The test in [tests/PaymentFailureTest.spec.ts](tests/PaymentFailureTest.spec.ts) covers a failure path by:

- Adding products to the cart
- Proceeding to checkout
- Filling details
- Reaching the payment page
- Triggering a payment failure condition
- Verifying the error message shown to the user

---

## Configuration and Environment Handling

The framework uses [playwright.config.ts](playwright.config.ts) for Playwright settings.

### Key configuration details

- Base URL is set to the target application
- Test directory points to [tests](tests)
- Reports are generated in HTML format
- Screenshots and traces are captured on failure
- Microsoft Edge is configured as the browser project

### Secret management

Sensitive values are loaded through [Config/Secrets.ts](Config/Secrets.ts), which reads from `.env` and falls back to environment variables.

This is important for protecting card information and similar secrets.

---

## Logging and Diagnostics

Logging is an important part of this framework. The implementation in [logsrc/logger.ts](logsrc/logger.ts) uses Winston to produce structured logs.

### What the logging layer provides

- Console-friendly log output
- Structured JSON metadata for test events
- Redaction of sensitive fields
- Correlation IDs for traceability

### Why this matters

When an automated test fails, the logs and attached evidence help identify what happened and where the flow broke.

---

## Evidence and Reporting

The framework stores evidence in a few different ways:

- Screenshots are saved in [screenshots](screenshots)
- Playwright reports are generated in [playwright-report](playwright-report)
- Test traces and run artifacts are stored in [test-results](test-results)

This makes failures easier to investigate and review.

---

## Dependency Overview

The project depends on the following core packages:

- Playwright Test: browser automation
- TypeScript support: type safety and modern syntax
- Dotenv: environment variable loading
- Winston: structured logging

These dependencies are declared in [package.json](package.json).

---

## How to Run the Tests

From the UI folder, tests can be executed with Playwright using:

```bash
npx playwright test
```

This will run the test suite according to the configuration in [playwright.config.ts](playwright.config.ts).

---

## Why This Architecture Is Effective

This framework is effective because it separates concerns clearly:

- Tests describe behavior
- Page objects describe UI interactions
- Flows describe user journeys
- Locators centralize selectors
- Data files hold input values
- Logging provides visibility into execution

That separation improves readability, reduces duplication, and makes future changes easier.

---

## Summary

The UI project is a well-structured Playwright automation framework built around the following principles:

- Maintainable test design
- Reusable page and flow abstractions
- Centralized selectors and data
- Strong logging and evidence support
- Clear separation between test logic and implementation details

This architecture is suitable for expanding the automation suite with more scenarios over time.
