# "Inventory Logic" Flow

**Focus:** Data validation, sorting algorithms, and state management.

**Launch URL:** https://www.saucedemo.com/

## UC-1 Sorting Validation

- Login with standard_user.
- Select "Price (low to high)" from the sort dropdown.
- **Validation:** Scrape the prices of all items on the page and programmatically verify that the array is sorted correctly in ascending order.

## UC-2 Cart State Logic

- Add two different items to the cart.
- Verify the cart badge shows "2".
- Remove one item via the "Remove" button on the Inventory page.
- Verify the cart badge updates to "1".

## Technical Requirements

- **Tool:** WebDriverIO.
- **Browsers:** Firefox, Edge (Run in Parallel).
- **Pattern:** Page Object Model (POM).
- **Locators:** XPath (Focus on text-based selection).
- **Parametrization:** Use Data Provider for the items being added/removed.
- **Documentation:** Add a README.md explaining the sorting validation logic.

---

## Implementation

The project uses WebdriverIO, Cucumber and the Page Object Model pattern.
Tests run in Firefox and Microsoft Edge in parallel.

## Sorting Validation Logic

1. Select the "Price (low to high)" option.
2. Get all product prices from the inventory page.
3. Remove the currency symbol and convert prices to numbers.
4. Create a copy of the price array and sort it using `sort((a, b) => a - b)`.
5. Compare the original array with the sorted array.

If both arrays are equal, the prices are sorted correctly.

## Cart State Validation

The test adds two different products, checks the cart badge,
removes one product and checks the updated badge.

Cucumber Scenario Outline and Examples are used to provide
different product combinations.

## How to Run

Install dependencies:

    npm ci

Run tests:

    npm run wdio

## Test Results

- Firefox: 3 scenarios passed.
- Microsoft Edge: 3 scenarios passed.
- Total: 6 scenarios and 30 steps passed.
- Execution time: 19 seconds.

## Environment

The tests were successfully executed using Node.js v24.14.0 on Windows.
The installed WebdriverIO version reports a Node.js compatibility warning.