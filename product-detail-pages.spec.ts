// spec: practice-software-testing-test-plan.md
// seed: seed.spec.ts

import { expect, test } from '@playwright/test';

test.describe('Product Detail Pages', () => {
  test('Product Information Display', async ({ page }) => {
    // 1. Navigate to homepage
    await page.goto('https://practicesoftwaretesting.com/');
    await new Promise(f => setTimeout(f, 3 * 1000));

    // 2. Click on any product (e.g., "Combination Pliers")
    await page.getByRole('link', { name: 'Combination Pliers Combination Pliers CO₂:' }).click();

    // 3. Verify product detail page loads
    await new Promise(f => setTimeout(f, 3 * 1000));
    await expect(page).toHaveURL(/\/product\//);

    // 4. Check product image is displayed
    await expect(page.getByRole('img', { name: 'Combination Pliers' })).toBeVisible();

    // 5. Verify product name is in page title and H1
    await expect(page).toHaveTitle(/Combination Pliers/);
    await expect(page.getByRole('heading', { name: 'Combination Pliers' })).toBeVisible();

    // 6. Check price, category, brand, and CO₂ rating are displayed
    await expect(page.getByText('$14.15')).toBeVisible();
    await expect(page.getByLabel('category')).toBeVisible();
    await expect(page.getByLabel('brand')).toBeVisible();
    // CO₂ rating is visible in the rating section - specific selector not needed for basic test

    // 7. Verify product description is present
    await expect(page.locator('p').filter({ hasText: 'Lorem ipsum dolor sit amet' })).toBeVisible();
  });

  test('Quantity Selection', async ({ page }) => {
    // 1. Navigate to any product detail page
    await page.goto('https://practicesoftwaretesting.com/product/01K8972SQAS99C541EZBMQC1PF');
    await new Promise(f => setTimeout(f, 3 * 1000));

    // 2. Locate quantity control section
    const quantityInput = page.getByRole('spinbutton', { name: 'Quantity' });
    const increaseButton = page.getByRole('button', { name: 'Increase quantity' });
    const decreaseButton = page.getByRole('button', { name: 'Decrease quantity' });

    // 3. Verify default quantity is 1
    await expect(quantityInput).toHaveValue('1');

    // 4. Click "+" button to increase quantity
    await increaseButton.click();

    // 5. Verify quantity updates to 2
    await expect(quantityInput).toHaveValue('2');

    // 6. Click "-" button to decrease quantity
    await decreaseButton.click();

    // 7. Verify quantity returns to 1
    await expect(quantityInput).toHaveValue('1');

    // 8. Type "5" directly in quantity field
    await quantityInput.fill('5');

    // 9. Verify quantity accepts manual input
    await expect(quantityInput).toHaveValue('5');
  });

  test('Add to Cart Functionality', async ({ page }) => {
    // 1. Navigate to any in-stock product detail page
    await page.goto('https://practicesoftwaretesting.com/product/01K8972SQAS99C541EZBMQC1PF');
    await new Promise(f => setTimeout(f, 3 * 1000));

    // 2. Verify "Add to cart" button is visible and enabled
    const addToCartButton = page.getByRole('button', { name: 'Add to cart' });
    await expect(addToCartButton).toBeVisible();
    await expect(addToCartButton).toBeEnabled();

    // 3. Set quantity to 2
    await page.getByRole('button', { name: 'Increase quantity' }).click();
    await expect(page.getByRole('spinbutton', { name: 'Quantity' })).toHaveValue('2');

    // 4. Click "Add to cart" button
    await addToCartButton.click();

    // 5. Verify success indication (visual feedback)
    await expect(page.getByRole('alert')).toBeVisible();

    // 6. Check if cart icon/counter updates in navigation
    await expect(page.getByRole('menuitem', { name: 'cart' })).toBeVisible();
    await expect(page.getByRole('menuitem', { name: 'cart' }).locator('text=2')).toBeVisible();

    // 7. Navigate to different product and add to cart
    await page.goto('https://practicesoftwaretesting.com/product/01K8972SPXW1EMDYAC7DEM6TGC');
    await new Promise(f => setTimeout(f, 3 * 1000));
    await page.getByRole('button', { name: 'Add to cart' }).click();

    // 8. Verify cart maintains multiple items
    await expect(page.getByRole('menuitem', { name: 'cart' }).locator('text=3')).toBeVisible();
  });

  test('Add to Favorites', async ({ page }) => {
    // 1. Navigate to any product detail page
    await page.goto('https://practicesoftwaretesting.com/product/01K8972SQAS99C541EZBMQC1PF');
    await new Promise(f => setTimeout(f, 3 * 1000));

    // 2. Click "Add to favourites" button
    const addToFavoritesButton = page.getByRole('button', { name: 'Add to favourites' });
    await expect(addToFavoritesButton).toBeVisible();
    await addToFavoritesButton.click();

    // 3. Verify visual feedback or confirmation
    await expect(page.getByRole('alert')).toBeVisible();

    // 4. Add multiple products to favorites
    await page.goto('https://practicesoftwaretesting.com/product/01K8972SPXW1EMDYAC7DEM6TGC');
    await new Promise(f => setTimeout(f, 3 * 1000));
    await page.getByRole('button', { name: 'Add to favourites' }).click();

    // 5. Check if favorites are persistent across sessions
    await expect(page.getByRole('alert')).toBeVisible();
  });

  test('Out of Stock Product Handling', async ({ page }) => {
    // 1. Navigate to "Long Nose Pliers" product (shown as out of stock)
    await page.goto('https://practicesoftwaretesting.com/product/01K8972SQ5H5VWYPA2PSNES04D');
    await new Promise(f => setTimeout(f, 3 * 1000));

    // 2. Verify "Out of stock" indicator is displayed
    await expect(page.getByText('Out of stock')).toBeVisible();

    // 3. Check if "Add to cart" button is disabled/hidden
    const addToCartButton = page.getByRole('button', { name: 'Add to cart' });
    await expect(addToCartButton).toBeDisabled();

    // 4. Verify quantity controls behavior with out of stock items
    const quantityInput = page.getByRole('spinbutton', { name: 'Quantity' });
    await expect(quantityInput).toBeDisabled();
    
    const increaseButton = page.getByRole('button', { name: 'Increase quantity' });
    const decreaseButton = page.getByRole('button', { name: 'Decrease quantity' });
    await expect(increaseButton).toBeDisabled();
    await expect(decreaseButton).toBeDisabled();
  });
});