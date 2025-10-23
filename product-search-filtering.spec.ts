// spec: practice-software-testing-test-plan.md
// seed: seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Product Search and Filtering', () => {
  test('Text Search Functionality', async ({ page }) => {
    // 1. Navigate to homepage
    await page.goto('https://practicesoftwaretesting.com/');
    await new Promise(f => setTimeout(f, 3 * 1000));

    // 2. Locate search box in left sidebar
    const searchBox = page.locator('[data-test="search-query"]');
    await expect(searchBox).toBeVisible();

    // 3. Enter "hammer" in search field
    await searchBox.fill('hammer');

    // 4. Click "Search" button
    await page.locator('[data-test="search-submit"]').click();

    // 5. Verify filtered results contain only hammer-related products
    await expect(page.getByRole('heading', { name: 'Searched for: hammer' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Hammer' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Claw Hammer' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Thor Hammer' })).toBeVisible();

    // 6. Clear search using "X" button
    await page.locator('[data-test="search-reset"]').click();

    // 7. Verify all products return to view
    await expect(page.getByRole('heading', { name: 'Searched for: hammer' })).not.toBeVisible();
  });

  test('Category Checkbox Filtering', async ({ page }) => {
    // 1. Navigate to homepage
    await page.goto('https://practicesoftwaretesting.com/');
    await new Promise(f => setTimeout(f, 3 * 1000));

    // 2. Locate "By category" checkboxes in sidebar
    const handToolsCheckbox = page.locator('[data-test="category-01"]');
    
    // 3. Check "Hand Tools" checkbox
    await handToolsCheckbox.check();

    // 4. Verify only hand tools are displayed
    await expect(page.getByRole('heading', { name: 'Combination Pliers' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Pliers' })).toBeVisible();

    // 5. Check "Hammer" sub-category checkbox
    const hammerCheckbox = page.locator('[data-test="category-hammer"]');
    await hammerCheckbox.check();

    // 6. Verify only hammer products are displayed
    await expect(page.getByRole('heading', { name: 'Hammer' })).toBeVisible();

    // 7. Uncheck all category filters
    await handToolsCheckbox.uncheck();
    await hammerCheckbox.uncheck();

    // 8. Verify all products return
    await expect(page.getByRole('heading', { name: 'Combination Pliers' })).toBeVisible();
  });

  test('Brand Filtering', async ({ page }) => {
    // 1. Navigate to homepage
    await page.goto('https://practicesoftwaretesting.com/');
    await new Promise(f => setTimeout(f, 3 * 1000));

    // 2. Locate "By brand" section in sidebar
    const forgeFlexCheckbox = page.locator('[data-test="brand-01"]');

    // 3. Check "ForgeFlex Tools" checkbox
    await forgeFlexCheckbox.check();

    // 4. Verify only ForgeFlex Tools products are displayed
    await expect(page.getByText('ForgeFlex Tools')).toBeVisible();

    // 5. Check "MightyCraft Hardware" checkbox additionally
    const mightyCraftCheckbox = page.locator('[data-test="brand-02"]');
    await mightyCraftCheckbox.check();

    // 6. Verify products from both brands are shown
    await expect(page.getByText('ForgeFlex Tools')).toBeVisible();
    await expect(page.getByText('MightyCraft Hardware')).toBeVisible();

    // 7. Uncheck all brand filters
    await forgeFlexCheckbox.uncheck();
    await mightyCraftCheckbox.uncheck();
  });

  test('Eco-Friendly Product Filtering', async ({ page }) => {
    // 1. Navigate to homepage
    await page.goto('https://practicesoftwaretesting.com/');
    await new Promise(f => setTimeout(f, 3 * 1000));

    // 2. Locate "Sustainability" section in sidebar
    const ecoCheckbox = page.locator('[data-test="eco-friendly"]');

    // 3. Check "Show only eco-friendly products" checkbox
    await ecoCheckbox.check();

    // 4. Verify filtered products display eco-friendly indicators
    await expect(page.getByText('ECO')).toBeVisible();

    // 5. Uncheck the eco-friendly filter
    await ecoCheckbox.uncheck();

    // 6. Verify all products return to view
    const productCards = page.locator('[data-test^="product-"]');
    await expect(productCards).toHaveCount(9);
  });

  test('Product Sorting', async ({ page }) => {
    // 1. Navigate to homepage
    await page.goto('https://practicesoftwaretesting.com/');
    await new Promise(f => setTimeout(f, 3 * 1000));

    // 2. Locate sort dropdown in sidebar
    const sortDropdown = page.locator('[data-test="sort"]');
    await expect(sortDropdown).toBeVisible();

    // 3. Select "Name (A - Z)" sorting
    await sortDropdown.selectOption('name-asc');
    await expect(page.locator('[data-test^="product-"]').first().getByRole('heading')).toContainText('Bolt Cutters');

    // 4. Select "Price (Low - High)" sorting
    await sortDropdown.selectOption('price-asc');
    await expect(page.locator('[data-test^="product-"]').first().getByText('$')).toContainText('$9.17');

    // 5. Select "Price (High - Low)" sorting
    await sortDropdown.selectOption('price-desc');
    await expect(page.locator('[data-test^="product-"]').first().getByText('$')).toContainText('$48.41');

    // 6. Test CO₂ Rating sorting
    await sortDropdown.selectOption('co2-asc');
    await expect(page.locator('[data-test^="product-"]').first()).toBeVisible();
  });
});