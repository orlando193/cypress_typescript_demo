# Cypress TypeScript E2E Testing Demo

A comprehensive end-to-end testing suite for the Sauce Demo application built with **Cypress 15.17.0** and **TypeScript**, demonstrating professional UI automation practices using the **Page Object Model** pattern.

## 📋 Overview

This project showcases advanced Cypress testing capabilities including:
- **Session-based authentication** with custom Cypress commands
- **Page Object Model** architecture for maintainable test code
- **Batch operations** on inventory items (add/remove multiple items)
- **End-to-end order processing** workflows
- **TypeScript** for type-safe automation code
- **Test isolation** and reliable session management

## 🛠 Technology Stack

- **Cypress**: 15.17.0 - Modern E2E testing framework
- **TypeScript**: 5.7.3 - Type-safe JavaScript
- **Node.js**: v22.14.0+
- **Test Target**: [Sauce Demo](https://www.saucedemo.com/)

## 🏗 Architecture

### Page Object Model (POM)

The project follows the **Page Object Model** pattern where each page of the application is represented as a TypeScript class with:
- **Private selectors** as constants for maintainability
- **Getters** returning Cypress chainable elements
- **Methods** for page interactions (fluent interface pattern with `return this`)

### Project Structure

```
cypress/
├── e2e/                          # Test specifications
│   ├── add-or-remove.spec.ts    # Add/remove cart item tests
│   ├── logout.spec.ts           # Logout functionality tests
│   └── proccessOrder.spec.ts    # End-to-end order processing
├── pages/                        # Page Object classes
│   ├── home.page.ts             # Inventory/home page
│   ├── cart.page.ts             # Shopping cart page
│   ├── checkout.page.ts         # Checkout form page
│   ├── checkOutOverview.page.ts # Order review page
│   ├── checkOutComplete.page.ts # Order completion page
│   └── logout.page.ts           # Logout operations
├── fixtures/                     # Test data
│   └── users.json               # User credentials
└── support/
    ├── commands.ts              # Custom Cypress commands
    └── e2e.ts                   # E2E configuration and accessibility setup
```

## 🔐 Authentication

### Custom `cy.loginWithSession` Command

Implemented a robust session-based login command that:
- **Reuses browser sessions** to speed up test execution
- **Validates sessions** before using them (prevents invalid session state)
- **Automatically performs login** if session validation fails
- **Handles page redirects** gracefully with `failOnStatusCode: false`

```typescript
// Usage in tests
beforeEach(() => {
    cy.loginWithSession(); // Uses standard_user by default
    cy.loginWithSession(customUser); // Pass specific user fixture
});
```

**Key Features**:
- Session persistence across tests
- Automatic fallback to UI login if needed
- DOM validation instead of HTTP status codes
- Proper async handling with `.then()` chains

## 📄 Page Objects

### HomePage (`home.page.ts`)
Manages inventory/home page interactions:
- ✅ `getAllInventoryItems()` - Retrieves all inventory items
- ✅ `addAllItemsToCart()` - Adds every item to cart
- ✅ `addItemsToCart(count)` - Adds specific number of items (using `Cypress._.take()`)
- ✅ `getInventoryItemCount()` - Returns total inventory items
- ✅ `clickshoppingCart()` - Navigates to cart

### CartPage (`cart.page.ts`)
Manages shopping cart operations:
- ✅ `getAllCartItems()` - Retrieves all cart items
- ✅ `removeAllItems()` - Removes every item from cart
- ✅ `removeItems(count)` - Removes specific number of items
- ✅ `getCartItemCount()` - Returns cart item count
- ✅ `clickCheckout()` - Proceeds to checkout

### CheckOutPage (`checkout.page.ts`)
Manages checkout form interactions:
- ✅ `fillFirstName(name)` - Enters first name
- ✅ `fillLastName(name)` - Enters last name
- ✅ `fillPostalCode(code)` - Enters postal code
- ✅ `clickContinue()` - Submits form
- ✅ `clickCancel()` - Cancels checkout
- ✅ `errorMessage` - Getter for validation error messages

### CheckOutOverviewPage (`checkOutOverview.page.ts`)
Manages order review page:
- ✅ `getAllOverviewItems()` - Retrieves items in review
- ✅ `getOverviewItemCount()` - Returns item count
- ✅ `verifyItemCount(expected)` - Asserts item count matches
- ✅ `clickFinish()` - Completes order
- ✅ `clickCancel()` - Cancels order

### CheckOutCompletePage (`checkOutComplete.page.ts`)
Manages order completion page:
- ✅ `successMessage` - Getter for completion confirmation

### LogoutPage (`logout.page.ts`)
Manages logout operations:
- ✅ `clickBurgerMenu()` - Opens navigation menu
- ✅ `clickLogout()` - Logs out user

## 🧪 Test Coverage

### Test Specs

#### 1. **add-or-remove.spec.ts** - Cart Operations
Tests adding and removing items with proper count verification:
- ✅ Add 3 items → verify cart shows 3 items
- ✅ Add 3 items → remove 2 → verify cart shows 1 item
- ✅ Add 3 items → remove all → verify cart is empty

**Key Testing Pattern**: Uses `beforeEach()` for test isolation, ensuring fresh login state for each test

#### 2. **logout.spec.ts** - Session Cleanup
Tests user logout functionality:
- ✅ User can log out and be redirected to login page

#### 3. **proccessOrder.spec.ts** - Complete Order Flow
End-to-end order processing with form validation:
- ✅ **Process order successfully** - Add items, fill checkout form, complete order, verify confirmation
- ✅ **Validate empty fields** - Submit empty checkout form and verify error message appears
- ✅ **Cancel checkout** - User can cancel at checkout and return to cart

## 🔧 Key Technical Implementations

### 1. Array Limiting Pattern
Solved the challenge of limiting array operations on Cypress chainables:
```typescript
// Using Cypress._.take() to limit items to add/remove
this.getAllCartItems().then(($items) => {
    Cypress._.take($items.toArray(), count).forEach((item) => {
        cy.wrap(item).find(this.selectors.removeButton).click()
    })
})
```
*Reason*: Cypress chainables aren't real arrays, so `.slice()` doesn't work. Solution converts to array first.

### 2. Session Validation Without Re-login
Validates session state by checking DOM instead of causing navigation loops:
```typescript
const validateSession = () => {
    return cy.visit('/inventory.html', { failOnStatusCode: false }).then(() => {
        return cy.document().then((doc) => {
            const found = !!doc.querySelector('.product_sort_container');
            if (!found) throw new Error('inventory not present');
        });
    });
};
```

### 3. Fluent Interface Pattern
All page methods return `this` for chainable operations:
```typescript
checkOutPage
    .fillFirstName("John")
    .fillLastName("Doe")
    .fillPostalCode("12345")
    .clickContinue()
```

### 4. Accessibility Testing with Cypress A11y
This repo includes automated accessibility validation using `cypress-axe` and `axe-core`.
- **Support file**: `cypress/support/e2e.ts` imports `cypress-axe` globally
- **Accessibility spec**: `cypress/e2e/accessibility.spec.ts` validates inventory, cart, checkout, and review pages
- **How it works**: `cy.injectAxe()` injects Axe into the page, then `cy.checkA11y()` scans for violations
- **WCAG-focused checks**: Uses `wcag2aa` by default for robust coverage
- **Benefits**: catches accessibility regressions as part of normal Cypress runs and improves UI quality

### 5. TypeScript Configuration
Optimized for Cypress compatibility:
- `module: "commonjs"` - CommonJS module format
- `moduleResolution: "node"` - Node.js module resolution
- `ignoreDeprecations: "5.0"` - Suppresses node10 deprecation warnings
- `strict: false` - Balanced type checking for test code

## 🚀 Getting Started

### Prerequisites
- Node.js v22.14.0 or higher
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Or with yarn
yarn install
```

### Running Tests

```bash
# Run all tests
npm run test
# or
npx cypress run

# Run specific spec file
npx cypress run --spec "cypress/e2e/proccessOrder.spec.ts"

# Run accessibility checks
npx cypress run --spec "cypress/e2e/accessibility.spec.ts"

# Open Cypress Test Runner (interactive mode)
npx cypress open
```

### Accessibility Guide

`cypress/e2e/accessibility.spec.ts` validates key pages in the checkout workflow:
- Inventory page
- Cart page
- Checkout form page
- Order overview page

Each check uses `cy.injectAxe()` and `cy.checkA11y()` to scan the page DOM for accessibility issues.

If a violation is detected, Cypress fails the test and reports the issue in the console/report.

### View Test Reports

Mochawesome HTML reports are generated in `cypress/reports/` after each test run.

## 📊 Test Results

**Current Status**: ✅ All tests passing

```
Process order tests
  ✓ should be able to process order successfully (5130ms)
  ✓ should not be able to continue checkout with empty fields
  ✓ should be able to cancel checkout

Add/Remove tests
  ✓ Add 3 items to cart
  ✓ Add 3 items then remove 2
  ✓ Add 3 items then remove all

Logout tests
  ✓ User can logout
```

## 🎯 Best Practices Demonstrated

1. **Page Object Model** - Separates test logic from page interactions
2. **Custom Commands** - Reusable authentication and common operations
3. **Type Safety** - Full TypeScript implementation with proper types
4. **Test Isolation** - `beforeEach()` ensures clean state for each test
5. **Fluent Interface** - Chainable method pattern for readability
6. **Selectors Strategy** - Uses data-test attributes for reliable element selection
7. **Error Handling** - Handles HTTP errors gracefully with `failOnStatusCode: false`
8. **Async Management** - Proper handling of Cypress async operations with `.then()` chains

## 📚 Learning Highlights

This project demonstrates proficiency in:
- Advanced Cypress session management and authentication patterns
- Page Object Model architecture for scalable test automation
- TypeScript in test automation for type safety
- Complex async operations and chainable patterns
- Batch operations on dynamic DOM elements
- E2E testing of multi-step workflows (checkout flows)
- Test data management with fixtures
- Debugging session and DOM state issues

## 🔗 References

- [Cypress Documentation](https://docs.cypress.io)
- [Sauce Demo](https://www.saucedemo.com/)
- [Page Object Model Pattern](https://docs.cypress.io/guides/references/best-practices#Organizing-Tests)
- [TypeScript with Cypress](https://docs.cypress.io/guides/tooling/typescript-support)