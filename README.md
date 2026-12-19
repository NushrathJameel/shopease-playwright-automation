# ShopEase – E-commerce UI Test Automation

## Project Overview

ShopEase is a beginner-level UI test automation project developed using Playwright and JavaScript.

The project automates key e-commerce functionalities of the SauceDemo website, including user authentication, product browsing, shopping cart operations, and the checkout process.

The main objective is to practise software testing concepts and develop practical skills in test automation.

## Technologies Used

- Playwright
- JavaScript
- Node.js
- Visual Studio Code
- Git and GitHub

## Application Under Test

Website: https://www.saucedemo.com/

## Test Coverage

The project includes 19 automated test cases covering:

| Module | Test Cases |
|---|---:|
| Login | 5 |
| Products | 4 |
| Shopping Cart | 4 |
| Checkout | 5 |
| End-to-End | 1 |
| **Total** | **19** |

### Testing Scenarios

- Successful and unsuccessful login attempts
- Login validation with empty fields
- Product visibility and price verification
- Product sorting
- Adding and removing products from the cart
- Cart item verification
- Checkout form validation
- Order completion
- Complete end-to-end shopping journey

## Project Structure

```text
shopease-playwright-automation/
│
├── pages/
│   ├── LoginPage.js
│   ├── ProductsPage.js
│   ├── CartPage.js
│   └── CheckoutPage.js
│
├── tests/
│   ├── login.spec.js
│   ├── products.spec.js
│   ├── cart.spec.js
│   ├── checkout.spec.js
│   └── e2e.spec.js
│
├── playwright.config.js
├── package.json
├── package-lock.json
└── README.md
```

## Design Pattern

This project follows the **Page Object Model (POM)** design pattern.

Page locators and actions are maintained separately from test scripts to improve code readability, reusability, and maintainability.

## How to Run the Project

### 1. Clone the repository

```bash
git clone https://github.com/NushrathJameel/shopease-playwright-automation.git
```

### 2. Navigate to the project folder

```bash
cd shopease-playwright-automation
```

### 3. Install dependencies

```bash
npm install
```

### 4. Install Playwright browsers

```bash
npx playwright install chromium
```

### 5. Run all tests

```bash
npx playwright test --project=chromium --workers=1
```

### 6. View the HTML test report

```bash
npx playwright show-report
```

## Test Execution Results

The complete test suite was executed successfully.

- Total test cases: 19
- Passed: 19
- Failed: 0
- Browser: Chromium

## Learning Outcomes

Through this project, I gained practical experience in:

- Writing automated UI test scripts using Playwright
- Locating and interacting with web elements
- Performing functional and validation testing
- Implementing the Page Object Model
- Automating end-to-end user journeys
- Executing test suites and reviewing HTML reports

---

**Project:** ShopEase – E-commerce UI Test Automation  
**Purpose:** QA Automation Learning and Portfolio Project
