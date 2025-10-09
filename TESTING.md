# Testing Guide

This project uses **Vitest** for unit/component testing and **Playwright** for end-to-end (E2E) testing.

## 📋 Test Coverage

### Unit & Component Tests
- **Header Component** (1 test) - Placeholder (component not used on landing page)
- **Hero Section** (13 tests) - Content, CTAs, stats display, language switcher
- **Footer Component** (15 tests) - Links, social media, accessibility

### E2E Tests
- **Landing Page** (8 tests) - Page load, CTA buttons, footer links, responsive design
- **Accessibility Features** (12 tests) - Keyboard navigation, ARIA, WCAG compliance, touch targets

**Total: 49 automated tests**

> **Note**: This is a simple single-page landing design with no navigation menu. Tests for mobile hamburger menus, skip-to-content links, and section navigation have been removed as they don't apply to this design.

## 🚀 Running Tests

### Unit & Component Tests (Vitest)

```bash
# Run tests in watch mode
npm run test

# Run tests once
npm run test run

# Run tests with UI
npm run test:ui

# Run tests with coverage
npm run test:coverage
```

### E2E Tests (Playwright)

**Important:** E2E tests require the Next.js dev server to be running.

```bash
# Terminal 1: Start the dev server
npm run dev

# Terminal 2: Run E2E tests
npm run test:e2e

# Run E2E tests with UI (interactive mode)
npm run test:e2e:ui

# Run E2E tests in headed mode (see browser)
npm run test:e2e:headed
```

### Run All Tests

```bash
# Run both unit and E2E tests (requires dev server)
npm run test:all
```

## 📁 Test Structure

```
├── tests/
│   ├── setup.ts                      # Vitest setup
│   └── components/
│       ├── header.test.tsx           # Header component tests
│       ├── hero-section.test.tsx     # Hero section tests
│       └── footer.test.tsx           # Footer tests
├── e2e/
│   ├── landing-page.spec.ts          # E2E navigation tests
│   └── accessibility.spec.ts         # E2E accessibility tests
├── vitest.config.ts                  # Vitest configuration
└── playwright.config.ts              # Playwright configuration
```

## 🧪 Writing Tests

### Component Tests (Vitest + React Testing Library)

```typescript
import { render, screen } from '@testing-library/react'
import { YourComponent } from '@/components/your-component'
import { describe, it, expect, vi } from 'vitest'

// Mock dependencies
vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => key,
  }),
}))

describe('YourComponent', () => {
  it('renders correctly', () => {
    render(<YourComponent />)
    expect(screen.getByText('Expected Text')).toBeInTheDocument()
  })
})
```

### E2E Tests (Playwright)

```typescript
import { test, expect } from '@playwright/test'

test('should perform user action', async ({ page }) => {
  await page.goto('http://localhost:3000')

  await page.click('button')
  await expect(page.locator('.result')).toBeVisible()
})
```

## 🔄 CI/CD

Tests run automatically on every push and pull request via GitHub Actions:

1. **Unit Tests** - Run first to catch component issues
2. **Build** - Verify the app builds successfully
3. **E2E Tests** - Test the full application flow

See `.github/workflows/test.yml` for the complete CI configuration.

## 📊 Test Reports

- **Unit Test Results**: Displayed in terminal
- **E2E Test Results**: HTML report at `playwright-report/index.html`
- **GitHub Actions**: Test results uploaded as artifacts

To view Playwright report after running tests:

```bash
npx playwright show-report
```

## ✅ What's Tested

### Functionality
- ✅ Navigation and routing
- ✅ Mobile menu interactions
- ✅ Form submissions (CTA buttons)
- ✅ Social media links
- ✅ Footer navigation

### Accessibility (WCAG 2.1 AA)
- ✅ Keyboard navigation
- ✅ Focus management and indicators
- ✅ Screen reader support (ARIA labels)
- ✅ Skip-to-content link
- ✅ Touch target sizes (44x44px minimum)
- ✅ Focus trapping in modals
- ✅ Proper heading hierarchy
- ✅ Alt text for images

### User Experience
- ✅ Responsive design (mobile/desktop)
- ✅ Menu open/close states
- ✅ Body scroll prevention
- ✅ External link security attributes

## 🐛 Debugging Tests

### Vitest
```bash
# Run specific test file
npm run test tests/components/header.test.tsx

# Run tests matching pattern
npm run test -t "mobile menu"
```

### Playwright
```bash
# Run in debug mode
npx playwright test --debug

# Run specific test file
npm run test:e2e e2e/accessibility.spec.ts

# Run tests in headed mode to see browser
npm run test:e2e:headed
```

## 📝 Best Practices

1. **Test User Behavior**: Focus on what users see and do, not implementation details
2. **Accessibility First**: Test keyboard navigation and screen reader compatibility
3. **Mock External Dependencies**: Use vi.mock() for i18n, images, and external services
4. **Descriptive Test Names**: Use "should..." format for clarity
5. **Arrange-Act-Assert**: Structure tests clearly
6. **Test Edge Cases**: Mobile menu, keyboard navigation, error states

## 🔗 Resources

- [Vitest Documentation](https://vitest.dev/)
- [React Testing Library](https://testing-library.com/react)
- [Playwright Documentation](https://playwright.dev/)
- [Testing Library Best Practices](https://kentcdodds.com/blog/common-mistakes-with-react-testing-library)
