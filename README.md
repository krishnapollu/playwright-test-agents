# Practice Software Testing - Playwright Test Suite

A comprehensive Playwright test automation suite for the [Practice Software Testing website](https://practicesoftwaretesting.com/), featuring 67+ test scenarios across multiple categories.

## 🎯 Project Overview

This project demonstrates modern test automation practices using Playwright with TypeScript, covering end-to-end testing of an e-commerce application with comprehensive scenarios including functional testing, UI validation, security testing, and edge cases.

## 🚀 Features

- **Comprehensive Test Coverage**: 67+ test scenarios across 10 categories
- **Modern Test Framework**: Playwright with TypeScript
- **Robust Selectors**: Semantic, role-based element selection
- **Cross-Browser Testing**: Support for Chromium, Firefox, and WebKit
- **CI/CD Ready**: GitHub Actions configuration included
- **Detailed Reporting**: Rich test reports with screenshots and traces

## 📋 Test Categories

### Core Functionality
- **Homepage & Product Display** - Product browsing, pagination, grid layout
- **Search & Filtering** - Search functionality, category filters, price ranges
- **Product Detail Pages** - Product info display, quantity controls, cart functionality
- **User Authentication** - Registration, login, password validation
- **Contact Forms** - Form submission, validation, error handling
- **Navigation & UI** - Menu navigation, responsive design, accessibility
- **Shopping Cart & E-commerce** - Cart management, checkout process

### Quality Assurance
- **Edge Cases & Negative Testing** - Security, boundary testing, error scenarios
- **Cross-browser Compatibility** - Multi-browser validation
- **Performance & Load Testing** - Response time validation

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd playwright-agents
```

2. Install dependencies:
```bash
npm install
```

3. Install Playwright browsers:
```bash
npx playwright install
```

## 🧪 Running Tests

### Run All Tests
```bash
npx playwright test
```

### Run Specific Test File
```bash
npx playwright test product-detail-pages.spec.ts
```

### Run Tests with UI Mode
```bash
npx playwright test --ui
```

### Run Tests in Headed Mode
```bash
npx playwright test --headed
```

### Generate Test Report
```bash
npx playwright show-report
```

## 📁 Project Structure

```
├── 📄 README.md                              # Project documentation
├── 📄 package.json                           # Dependencies and scripts
├── 📄 practice-software-testing-test-plan.md # Comprehensive test plan
├── 📄 seed.spec.ts                          # Test seed file
├── 🧪 Test Suites/
│   ├── homepage-product-display.spec.ts      # Homepage and product browsing
│   ├── product-search-filtering.spec.ts      # Search and filtering functionality
│   ├── product-detail-pages.spec.ts         # Product detail page testing
│   ├── user-authentication.spec.ts          # User registration and login
│   ├── contact-form-functionality.spec.ts   # Contact form validation
│   ├── navigation-user-interface.spec.ts    # Navigation and UI testing
│   ├── shopping-cart-ecommerce.spec.ts      # Shopping cart and checkout
│   ├── edge-cases-negative-testing.spec.ts  # Security and edge cases
│   └── test-suite-index.spec.ts            # Test suite overview
├── 📁 test-results/                         # Test execution results
└── 📁 .github/workflows/                    # CI/CD configuration
```

## 🎯 Key Test Scenarios

### Functional Testing
- ✅ Product catalog browsing and pagination
- ✅ Search functionality with filters
- ✅ Product detail information display
- ✅ Shopping cart management
- ✅ User authentication flow
- ✅ Contact form submission

### UI/UX Testing
- ✅ Responsive design validation
- ✅ Navigation consistency
- ✅ Visual element verification
- ✅ Mobile compatibility

### Security & Edge Cases
- ✅ Input validation testing
- ✅ Boundary value testing
- ✅ Error handling verification
- ✅ Session management testing

## 📊 Test Results

Recent test execution results:
- **Total Tests**: 67+ scenarios
- **Test Files**: 9 comprehensive suites
- **Coverage**: Frontend functionality, UI/UX, Security
- **Browser Support**: Chromium, Firefox, WebKit

## 🔧 Configuration

### Playwright Configuration
The project uses standard Playwright configuration with:
- TypeScript support
- Multiple browser testing
- Screenshot on failure
- Video recording for failed tests
- Detailed HTML reports

### Environment Setup
- Target Application: https://practicesoftwaretesting.com/
- Test Framework: Playwright with TypeScript
- Reporting: HTML reports with screenshots and traces

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 Test Plan

For detailed test scenarios and coverage, see [practice-software-testing-test-plan.md](./practice-software-testing-test-plan.md)

## 🔗 Related Links

- [Practice Software Testing Website](https://practicesoftwaretesting.com/)
- [Playwright Documentation](https://playwright.dev/)
- [Test Plan Document](./practice-software-testing-test-plan.md)

## 📄 License

This project is for educational and demonstration purposes.

---

**Built with** ❤️ **using Playwright & TypeScript**