// spec: practice-software-testing-test-plan.md
// seed: seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Shopping Cart and E-commerce Flow', () => {
  test('Cart Management', async ({ page }) => {
    // 1. Add multiple products to cart from different pages
    await page.goto('https://practicesoftwaretesting.com/product/01K8972SQAS99C541EZBMQC1PF');
    await new Promise(f => setTimeout(f, 3 * 1000));
    
    // Add first product
    await page.locator('[data-test="increase-quantity"]').click();
    await page.locator('[data-test="add-to-cart"]').click();
    await expect(page.getByText('2')).toBeVisible();

    // Add second product
    await page.goto('https://practicesoftwaretesting.com/product/01K893MYY5NDNSS3FNXNM12APF');
    await new Promise(f => setTimeout(f, 3 * 1000));
    await page.locator('[data-test="add-to-cart"]').click();

    // 2. Navigate to cart/checkout page (if accessible)
    await page.locator('[data-test="nav-cart"]').click();
    await expect(page).toHaveURL('/checkout');

    // 3. Verify cart contents are correct
    await expect(page.getByText('Hammer')).toBeVisible();
    await expect(page.getByText('Pliers')).toBeVisible();
    await expect(page.getByText('$12.58')).toBeVisible();
    await expect(page.getByText('$12.01')).toBeVisible();

    // 4. Test quantity modification in cart
    const quantityInput = page.locator('[data-test="cart-quantity-1"]');
    await quantityInput.fill('3');
    await expect(page.getByText('Total: $37.74')).toBeVisible(); // 2*12.58 + 12.01

    // 5. Test item removal from cart
    await page.locator('[data-test="remove-product-1"]').click();
    await expect(page.getByText('Hammer')).not.toBeVisible();
    await expect(page.getByText('$12.01')).toBeVisible(); // Only pliers remaining

    // 6. Test cart persistence across browser sessions
    await page.reload();
    await expect(page.getByText('Pliers')).toBeVisible();
  });

  test('Checkout Process', async ({ page }) => {
    // Setup: Add items to cart first
    await page.goto('https://practicesoftwaretesting.com/product/01K8972SQAS99C541EZBMQC1PF');
    await new Promise(f => setTimeout(f, 3 * 1000));
    await page.locator('[data-test="add-to-cart"]').click();

    // 1. Add items to cart (already done above)
    
    // 2. Navigate to checkout (if available)
    await page.locator('[data-test="nav-cart"]').click();
    await expect(page).toHaveURL('/checkout');

    // 3. Test checkout form completion
    await page.locator('[data-test="proceed-1"]').click();
    await expect(page).toHaveURL('/checkout/sign-in');

    // Sign in first
    await page.locator('[data-test="email"]').fill('customer@practicesoftwaretesting.com');
    await page.locator('[data-test="password"]').fill('welcome01');
    await page.locator('[data-test="login-submit"]').click();

    // Continue to address
    await expect(page).toHaveURL('/checkout/address');
    await page.locator('[data-test="address"]').fill('123 Test Street');
    await page.locator('[data-test="city"]').fill('Test City');
    await page.locator('[data-test="state"]').fill('TS');
    await page.locator('[data-test="country"]').selectOption('US');
    await page.locator('[data-test="postcode"]').fill('12345');
    await page.locator('[data-test="proceed-2"]').click();

    // Payment step
    await expect(page).toHaveURL('/checkout/payment');

    // 4. Verify order summary accuracy
    await expect(page.getByText('Hammer')).toBeVisible();
    await expect(page.getByText('$12.58')).toBeVisible();
    await expect(page.getByText('Total: $12.58')).toBeVisible();

    // 5. Test payment form fields (if present)
    await page.locator('[data-test="payment-method"]').selectOption('credit-card');
    await page.locator('[data-test="card-number"]').fill('4111111111111111');
    await page.locator('[data-test="expiry"]').fill('12/25');
    await page.locator('[data-test="cvv"]').fill('123');
    await page.locator('[data-test="cardholder-name"]').fill('Test User');

    // Complete order
    await page.locator('[data-test="finish-order"]').click();
    await expect(page).toHaveURL('/checkout/confirmation');
    await expect(page.getByText('Order placed successfully')).toBeVisible();
  });
});