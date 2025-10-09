import { test, expect } from '@playwright/test'

/**
 * Landing Page E2E Tests
 *
 * Note: This is a simple single-page landing page with no navigation menu.
 * Tests removed:
 * - Mobile menu functionality (no hamburger menu exists)
 * - Navigation links to sections (no header navigation)
 * - Skip-to-content link navigation features
 *
 * The page only has:
 * - Hero section with language switcher
 * - CTA buttons linking to external forms
 * - Footer with social links and policy pages
 */

test.describe('Landing Page - Basic Functionality', () => {
  test('should load homepage successfully', async ({ page }) => {
    await page.goto('http://localhost:3000')
    await expect(page).toHaveTitle(/Staying in Bern/)
  })

  test('should display hero section with main content', async ({ page }) => {
    await page.goto('http://localhost:3000')

    // Check for logo
    const logo = page.locator('img[alt="Staying in Bern Logo"]')
    await expect(logo).toBeVisible()

    // Check for language switcher
    const languageSwitcher = page.locator('[data-testid="language-switcher"]')
    await expect(languageSwitcher).toBeVisible()
  })

  test('should display CTA buttons with correct links', async ({ page }) => {
    await page.goto('http://localhost:3000')

    // Find all "Join as Local" buttons (there may be multiple on the page)
    const localButtons = page.locator('a[href*="typeform.com/to/eKoZvDsW"]')
    await expect(localButtons.first()).toBeVisible()

    // Find all "Join as Volunteer" buttons
    const volunteerButtons = page.locator('a[href*="typeform.com/to/j4aRQLtS"]')
    await expect(volunteerButtons.first()).toBeVisible()
  })

  test('CTA buttons should have correct security attributes', async ({ page }) => {
    await page.goto('http://localhost:3000')

    const localButton = page.locator('a[href*="typeform.com/to/eKoZvDsW"]').first()
    await expect(localButton).toHaveAttribute('target', '_blank')
    await expect(localButton).toHaveAttribute('rel', /noopener/)

    const volunteerButton = page.locator('a[href*="typeform.com/to/j4aRQLtS"]').first()
    await expect(volunteerButton).toHaveAttribute('target', '_blank')
    await expect(volunteerButton).toHaveAttribute('rel', /noopener/)
  })

  test('should display community stats', async ({ page }) => {
    await page.goto('http://localhost:3000')

    await expect(page.locator('text=500+')).toBeVisible()
    await expect(page.locator('text=1000+')).toBeVisible()
    await expect(page.locator('text=50+')).toBeVisible()
  })

  test('footer links should navigate to policy pages', async ({ page }) => {
    await page.goto('http://localhost:3000')

    // Click privacy link
    await page.click('a[href="/privacy"]')
    await expect(page).toHaveURL(/\/privacy/)

    // Go back and click terms
    await page.goto('http://localhost:3000')
    await page.click('a[href="/terms"]')
    await expect(page).toHaveURL(/\/terms/)

    // Go back and click cookies
    await page.goto('http://localhost:3000')
    await page.click('a[href="/cookies"]')
    await expect(page).toHaveURL(/\/cookies/)
  })

  test('social media links should be present and have correct attributes', async ({ page }) => {
    await page.goto('http://localhost:3000')

    // Scroll to footer where social links are
    await page.locator('footer').scrollIntoViewIfNeeded()

    const instagramLink = page.locator('a[href*="instagram.com/stayinginbern"]')
    const facebookLink = page.locator('a[href*="facebook.com"]')
    const linkedinLink = page.locator('a[href*="linkedin.com"]')
    const meetupLink = page.locator('a[href*="meetup.com"]')

    await expect(instagramLink).toBeVisible()
    await expect(facebookLink).toBeVisible()
    await expect(linkedinLink).toBeVisible()
    await expect(meetupLink).toBeVisible()

    // All should open in new tab
    await expect(instagramLink).toHaveAttribute('target', '_blank')
    await expect(facebookLink).toHaveAttribute('target', '_blank')
    await expect(linkedinLink).toHaveAttribute('target', '_blank')
    await expect(meetupLink).toHaveAttribute('target', '_blank')
  })

  test('should be responsive on mobile viewport', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 })
    await page.goto('http://localhost:3000')

    // Page should still render properly
    const logo = page.locator('img[alt="Staying in Bern Logo"]')
    await expect(logo).toBeVisible()

    // CTA buttons should be visible
    const localButton = page.locator('a[href*="typeform.com/to/eKoZvDsW"]').first()
    await expect(localButton).toBeVisible()
  })
})
