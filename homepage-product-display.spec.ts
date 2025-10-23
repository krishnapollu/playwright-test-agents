// spec: practice-software-testing-test-plan.md
// seed: seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Product Browsing and Catalog Navigation', () => {
  test('Homepage Product Display', async ({ page }) => {
    // 1. Navigate to https://practicesoftwaretesting.com/
    await page.goto('https://practicesoftwaretesting.com/');

    // 2. Wait for page to fully load
    await new Promise(f => setTimeout(f, 3 * 1000));

    // 3. Verify banner image is displayed
    await expect(page.getByRole('img', { name: 'Banner' })).toBeVisible();

    // 4. Verify product grid displays 9 products on first page
    const productCards = page.locator('[data-test^="product-"]');
    await expect(productCards).toHaveCount(9);

    // 5. Verify each product shows: image, name, CO₂ rating, price
    await expect(page.getByRole('heading', { name: 'Combination Pliers' })).toBeVisible();
    await expect(page.getByText('$14.15')).toBeVisible();
    await expect(page.getByText('CO₂:')).toBeVisible();

    // 6. Check for "Out of stock" indicators on unavailable products
    await expect(page.getByText('Out of stock')).toBeVisible();

    // Verify pagination controls show pages 1-5 with navigation arrows
    await expect(page.getByRole('button', { name: 'Page-1' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Page-2' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Page-3' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Page-4' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Page-5' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Next' })).toBeVisible();
  });

  test('Pagination Functionality', async ({ page }) => {
    // 1. Navigate to homepage
    await page.goto('https://practicesoftwaretesting.com/');
    await new Promise(f => setTimeout(f, 3 * 1000));

    // 2. Scroll to pagination section at bottom of product list
    const pagination = page.locator('nav').last();
    await pagination.scrollIntoViewIfNeeded();

    // 3. Click "Page-2" button
    await page.getByRole('button', { name: 'Page-2' }).click();

    // 4. Verify URL updates with page parameter
    await expect(page).toHaveURL(/.*page=2/);

    // 5. Verify different products are displayed
    await expect(page.getByRole('heading', { name: 'Sledgehammer' })).toBeVisible();

    // 6. Click "Next" button (»)
    await page.getByRole('button', { name: 'Next' }).click();

    // 7. Verify navigation to page 3
    await expect(page).toHaveURL(/.*page=3/);

    // 8. Click "Previous" button («)
    await page.getByRole('button', { name: 'Previous' }).click();

    // 9. Verify navigation back to page 2
    await expect(page).toHaveURL(/.*page=2/);
  });
});