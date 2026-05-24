# Google.com Playwright Automation Suite

This project contains automated tests for Google.com using Playwright framework. The test suite covers various aspects of Google's homepage and search functionality across multiple browsers and devices.

## 📋 Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

## 🚀 Installation

1. Clone or download this project
2. Install dependencies:
```bash
npm install
```

3. Install Playwright browsers:
```bash
npm run install:browsers
```

## 🧪 Test Structure

The test suite is organized into the following test files:

### `tests/homepage.spec.js`
- Homepage loading and basic element visibility
- Search input interaction
- Language options verification
- Page structure validation
- Responsive design checks

### `tests/search.spec.js`
- Basic search functionality
- Search suggestions
- "I'm Feeling Lucky" button
- Empty search handling
- Special characters in search queries

### `tests/navigation.spec.js`
- Navigation to Google Images
- Google Apps menu interaction
- Sign-in functionality
- Footer links verification
- Browser back/forward navigation

### `tests/responsive.spec.js`
- Multi-viewport testing (Desktop, Tablet, Mobile)
- Orientation change handling
- Touch interactions on mobile
- Zoom level functionality
- High DPI display support

## 🏃‍♂️ Running Tests

### Run all tests:
```bash
npm test
```

### Run tests in headed mode (visible browser):
```bash
npm run test:headed
```

### Run tests with UI mode:
```bash
npm run test:ui
```

### Run specific test file:
```bash
npx playwright test tests/homepage.spec.js
```

### Run tests in debug mode:
```bash
npm run test:debug
```

### Run tests on specific browser:
```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

## 📊 Reports

After running tests, view the HTML report:
```bash
npm run report
```

## 🔧 Configuration

The `playwright.config.js` file contains:

- **Multiple browser support**: Chromium, Firefox, WebKit
- **Mobile testing**: Pixel 5, iPhone 12
- **Timeouts**: Configured for reliable test execution
- **Retry logic**: Automatic retries on CI/CD
- **Screenshots & Videos**: Captured on failures
- **Parallel execution**: Tests run in parallel for faster execution

## 🎯 Best Practices Implemented

### ✅ Robust Selectors
- Multiple fallback selectors for elements
- Semantic selectors using ARIA labels
- Flexible selectors that work across updates

### ⏱️ Proper Waits
- `waitFor()` with visibility states
- `waitForLoadState()` for page navigation
- Strategic `waitForTimeout()` where necessary
- Increased timeouts for slow networks

### 🔍 Comprehensive Assertions
- Element visibility checks
- Text content verification
- URL validation
- Value assertions for form inputs

### 📱 Cross-Platform Testing
- Multiple viewport sizes
- Different browsers and devices
- Touch interaction simulation
- Responsive design validation

## 🛠️ Troubleshooting

### Common Issues:

1. **Tests failing due to timeouts**:
   - Increase timeout values in `playwright.config.js`
   - Check network connectivity
   - Run tests with `--headed` to debug visually

2. **Element not found errors**:
   - Google's UI may change; update selectors as needed
   - Use `page.locator().count()` to check element existence
   - Run tests with `--debug` to inspect elements

3. **Regional differences**:
   - Google shows different content based on location
   - Tests are designed to be flexible for regional variations
   - Some features may not be available in all regions

### Debug Commands:
```bash
# Run single test with debugging
npx playwright test tests/homepage.spec.js --debug

# Generate test code by recording
npx playwright codegen google.com

# Check which browsers are installed
npx playwright install --dry-run
```

## 📈 Continuous Integration

For CI/CD pipelines, use:
```bash
# Install dependencies and browsers
npm ci
npx playwright install --with-deps

# Run tests in CI mode
npm test
```

The configuration automatically:
- Reduces parallelism in CI
- Enables retries for flaky tests
- Captures artifacts on failures

## 🤝 Contributing

When adding new tests:
1. Follow the existing naming conventions
2. Use descriptive test names
3. Implement proper waits and assertions
4. Test across multiple browsers
5. Add comments for complex selectors

## 📝 Notes

- Tests are designed to be resilient to Google's UI changes
- Some tests may behave differently based on geographic location
- The test suite respects Google's robots.txt and rate limiting
- Tests use Google's public interface only

## 📄 License

MIT License - feel free to use and modify for your testing needs.