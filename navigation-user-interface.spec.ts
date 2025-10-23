// spec: practice-software-testing-test-plan.md
// seed: seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Navigation and User Interface', () => {
  test('Main Navigation Functionality', async ({ page }) => {
    // 1. Navigate to homepage
    await page.goto('https://practicesoftwaretesting.com/');
    await new Promise(f => setTimeout(f, 3 * 1000));

    // 2. Test all main navigation links
    
    // Test Home link
    await page.locator('[data-test="nav-home"]').click();
    await expect(page).toHaveURL('/');
    
    // Test logo returns to homepage
    await page.goto('https://practicesoftwaretesting.com/contact');
    await page.locator('[data-test="nav-logo"]').click();
    await expect(page).toHaveURL('/');

    // Test Categories dropdown
    await page.locator('[data-test="nav-categories"]').click();
    await expect(page.locator('[data-test="nav-hand-tools"]')).toBeVisible();
    await expect(page.locator('[data-test="nav-power-tools"]')).toBeVisible();
    await expect(page.locator('[data-test="nav-other"]')).toBeVisible();
    await expect(page.locator('[data-test="nav-special-tools"]')).toBeVisible();
    await expect(page.locator('[data-test="nav-rentals"]')).toBeVisible();

    // Test category navigation
    await page.locator('[data-test="nav-hand-tools"]').click();
    await expect(page).toHaveURL('/category/hand-tools');

    // Test Contact link
    await page.locator('[data-test="nav-contact"]').click();
    await expect(page).toHaveURL('/contact');

    // Test Sign in link
    await page.locator('[data-test="nav-sign-in"]').click();
    await expect(page).toHaveURL('/auth/login');

    // 3. Verify correct page navigation
    // All navigation tests above verify correct page navigation

    // 4. Test navigation from different starting pages
    await page.goto('https://practicesoftwaretesting.com/auth/register');
    await page.locator('[data-test="nav-home"]').click();
    await expect(page).toHaveURL('/');
  });

  test('Category Navigation Menu', async ({ page }) => {
    // 1. Navigate to homepage
    await page.goto('https://practicesoftwaretesting.com/');
    await new Promise(f => setTimeout(f, 3 * 1000));

    // 2. Click on "Categories" in main navigation
    await page.locator('[data-test="nav-categories"]').click();

    // 3. Verify dropdown menu opens with all category options
    await expect(page.locator('[data-test="nav-categories"]')).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator('[data-test="nav-hand-tools"]')).toBeVisible();
    await expect(page.locator('[data-test="nav-power-tools"]')).toBeVisible();
    await expect(page.locator('[data-test="nav-other"]')).toBeVisible();
    await expect(page.locator('[data-test="nav-special-tools"]')).toBeVisible();
    await expect(page.locator('[data-test="nav-rentals"]')).toBeVisible();

    // 4. Click on "Hand Tools" category
    await page.locator('[data-test="nav-hand-tools"]').click();

    // 5. Verify URL changes to /category/hand-tools
    await expect(page).toHaveURL('/category/hand-tools');

    // 6. Verify products displayed match Hand Tools category
    await expect(page.getByRole('heading', { name: 'Hand Tools' })).toBeVisible();

    // 7. Repeat for other categories
    await page.locator('[data-test="nav-categories"]').click();
    await page.locator('[data-test="nav-power-tools"]').click();
    await expect(page).toHaveURL('/category/power-tools');

    await page.locator('[data-test="nav-categories"]').click();
    await page.locator('[data-test="nav-other"]').click();
    await expect(page).toHaveURL('/category/other');

    await page.locator('[data-test="nav-categories"]').click();
    await page.locator('[data-test="nav-special-tools"]').click();
    await expect(page).toHaveURL('/category/special-tools');
  });

  test('Footer Links and Information', async ({ page }) => {
    // 1. Scroll to bottom of any page
    await page.goto('https://practicesoftwaretesting.com/');
    await page.locator('footer').scrollIntoViewIfNeeded();

    // 2. Click "GitHub repo" link
    const [githubPage] = await Promise.all([
      page.waitForEvent('popup'),
      page.locator('[data-test="github-link"]').click()
    ]);

    // 3. Verify external link opens to GitHub repository
    await expect(githubPage).toHaveURL(/github\.com.*practice-software-testing/);

    // 4. Click "Support this project" link
    const [supportPage] = await Promise.all([
      page.waitForEvent('popup'),
      page.locator('[data-test="support-link"]').click()
    ]);
    await expect(supportPage).toHaveURL(/testwithroy\.com/);

    // 5. Click "Privacy Policy" link
    await page.locator('[data-test="privacy-link"]').click();
    await expect(page).toHaveURL('/privacy');

    // 6. Test "Barn Images" and "Unsplash" attribution links
    const [barnImagesPage] = await Promise.all([
      page.waitForEvent('popup'),
      page.locator('[data-test="barn-images-link"]').click()
    ]);
    await expect(barnImagesPage).toHaveURL(/unsplash\.com.*@barnimages/);

    const [unsplashPage] = await Promise.all([
      page.waitForEvent('popup'),
      page.locator('[data-test="unsplash-link"]').click()
    ]);
    await expect(unsplashPage).toHaveURL(/unsplash\.com.*photos/);
  });

  test('Language Selector', async ({ page }) => {
    // 1. Locate language selector button (EN flag)
    await page.goto('https://practicesoftwaretesting.com/');
    const languageSelector = page.locator('[data-test="language-selector"]');
    await expect(languageSelector).toBeVisible();
    await expect(languageSelector.getByText('EN')).toBeVisible();

    // 2. Click language selector
    await languageSelector.click();

    // 3. Check for additional language options
    await expect(page.locator('[data-test="lang-en"]')).toBeVisible();
    await expect(page.locator('[data-test="lang-es"]')).toBeVisible();
    await expect(page.locator('[data-test="lang-fr"]')).toBeVisible();

    // 4. Test language switching functionality (if available)
    await page.locator('[data-test="lang-es"]').click();
    await expect(page.getByText('Inicio')).toBeVisible(); // Spanish for "Home"

    await languageSelector.click();
    await page.locator('[data-test="lang-en"]').click();
    await expect(page.getByText('Home')).toBeVisible(); // Back to English
  });

  test('Mobile Responsiveness', async ({ page }) => {
    // 1. Resize browser to mobile width (375px)
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('https://practicesoftwaretesting.com/');
    await new Promise(f => setTimeout(f, 3 * 1000));

    // 2. Verify navigation collapses appropriately
    await expect(page.locator('[data-test="mobile-menu-toggle"]')).toBeVisible();
    await expect(page.locator('[data-test="nav-home"]')).not.toBeVisible();

    // Open mobile menu
    await page.locator('[data-test="mobile-menu-toggle"]').click();
    await expect(page.locator('[data-test="nav-home"]')).toBeVisible();

    // 3. Test product grid responsiveness
    const productGrid = page.locator('[data-test="products-grid"]');
    await expect(productGrid).toHaveCSS('grid-template-columns', '1fr');

    // 4. Check form layouts on mobile
    await page.goto('https://practicesoftwaretesting.com/contact');
    const contactForm = page.locator('[data-test="contact-form"]');
    await expect(contactForm).toHaveCSS('flex-direction', 'column');

    // 5. Verify all functionality works on mobile viewport
    await page.locator('[data-test="first-name"]').fill('Test');
    await page.locator('[data-test="last-name"]').fill('User');
    await page.locator('[data-test="email"]').fill('test@example.com');
    await page.locator('[data-test="subject"]').selectOption('customer-service');
    await page.locator('[data-test="message"]').fill('Mobile test message');
    
    // Form should be functional on mobile
    await expect(page.locator('[data-test="contact-submit"]')).toBeVisible();
    await expect(page.locator('[data-test="contact-submit"]')).toBeEnabled();
  });
});