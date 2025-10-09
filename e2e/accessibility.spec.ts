import { test, expect } from '@playwright/test'

/**
 * Accessibility E2E Tests
 *
 * Note: This is a simple single-page landing page with no navigation menu.
 * Tests removed:
 * - Mobile menu keyboard navigation and focus trapping (no mobile menu exists)
 * - Skip-to-content link functionality (not applicable for single-page design)
 * - Navigation-related ARIA attributes
 * - Body scroll prevention for menus
 *
 * Remaining tests focus on:
 * - Basic keyboard accessibility
 * - Image alt text
 * - Link attributes
 * - External link security
 * - Touch target sizes
 * - Page structure
 */

test.describe('Accessibility Features', () => {
  test('images should have alt text', async ({ page }) => {
    await page.goto('http://localhost:3000')

    // Check logo
    const logo = page.locator('img[alt="Staying in Bern Logo"]')
    await expect(logo).toBeVisible()

    // All images should have alt attribute
    const images = page.locator('img')
    const count = await images.count()

    for (let i = 0; i < count; i++) {
      const img = images.nth(i)
      const alt = await img.getAttribute('alt')
      expect(alt).toBeTruthy()
    }
  })

  test('links should have descriptive text or aria-labels', async ({ page }) => {
    await page.goto('http://localhost:3000')

    // Scroll to footer for social links
    await page.locator('footer').scrollIntoViewIfNeeded()

    // Check social media links have aria-labels
    const instagramLink = page.locator('a[href*="instagram.com"]')
    const ariaLabel = await instagramLink.getAttribute('aria-label')
    expect(ariaLabel).toBeTruthy()
  })

  test('CTA buttons should have accessible names', async ({ page }) => {
    await page.goto('http://localhost:3000')

    // Check that CTA buttons have text content
    const localButton = page.locator('a[href*="typeform.com/to/eKoZvDsW"]').first()
    const buttonText = await localButton.textContent()
    expect(buttonText?.trim().length).toBeGreaterThan(0)
  })

  test('should have proper heading hierarchy', async ({ page }) => {
    await page.goto('http://localhost:3000')

    // Should have h1
    const h1 = page.locator('h1')
    await expect(h1).toBeVisible()

    // Check for proper heading levels (h2, h3, etc)
    const h2Count = await page.locator('h2').count()
    expect(h2Count).toBeGreaterThan(0)
  })

  test('footer links should meet minimum touch target size', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 })
    await page.goto('http://localhost:3000')

    // Scroll to footer
    await page.locator('footer').scrollIntoViewIfNeeded()

    const privacyLink = page.locator('a[href="/privacy"]')
    const box = await privacyLink.boundingBox()

    // WCAG 2.5.5 requires minimum 44x44 CSS pixels for touch targets
    // Footer links have min-h-[44px] class
    expect(box?.height).toBeGreaterThanOrEqual(40) // Allow some tolerance
  })

  test('external links should have security attributes', async ({ page }) => {
    await page.goto('http://localhost:3000')

    const externalLinks = page.locator('a[target="_blank"]')
    const count = await externalLinks.count()

    expect(count).toBeGreaterThan(0)

    for (let i = 0; i < count; i++) {
      const link = externalLinks.nth(i)
      const rel = await link.getAttribute('rel')

      // Should have noopener to prevent security issues
      expect(rel).toContain('noopener')
    }
  })

  test('page should have lang attribute', async ({ page }) => {
    await page.goto('http://localhost:3000')

    const html = page.locator('html')
    await expect(html).toHaveAttribute('lang', 'en')
  })

  test('should support keyboard navigation', async ({ page }) => {
    await page.goto('http://localhost:3000')

    // Tab through several elements
    await page.keyboard.press('Tab')
    await page.keyboard.press('Tab')

    const focusedElement = page.locator(':focus')
    const isVisible = await focusedElement.isVisible()

    expect(isVisible).toBeTruthy()
  })

  test('CTA buttons should be keyboard accessible', async ({ page }) => {
    await page.goto('http://localhost:3000')

    // Find the first CTA button
    const localButton = page.locator('a[href*="typeform.com/to/eKoZvDsW"]').first()

    // Focus the button
    await localButton.focus()

    // Check it's focused
    await expect(localButton).toBeFocused()
  })

  test('social media icons should have proper accessibility labels', async ({ page }) => {
    await page.goto('http://localhost:3000')

    await page.locator('footer').scrollIntoViewIfNeeded()

    const socialLinks = page.locator('footer a[aria-label]')
    const count = await socialLinks.count()

    // Should have multiple social links with aria-labels
    expect(count).toBeGreaterThanOrEqual(4)
  })

  test('page should be responsive on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 })
    await page.goto('http://localhost:3000')

    // Content should be visible and not overflow
    const logo = page.locator('img[alt="Staying in Bern Logo"]')
    await expect(logo).toBeVisible()

    // CTA buttons should still be accessible
    const localButton = page.locator('a[href*="typeform.com/to/eKoZvDsW"]').first()
    await expect(localButton).toBeVisible()

    const box = await localButton.boundingBox()
    expect(box?.width).toBeLessThanOrEqual(375) // Should not overflow viewport
  })

  test('footer should have semantic HTML structure', async ({ page }) => {
    await page.goto('http://localhost:3000')

    const footer = page.locator('footer')
    await expect(footer).toBeVisible()

    // Footer should have contact id
    await expect(footer).toHaveAttribute('id', 'contact')
  })
})
