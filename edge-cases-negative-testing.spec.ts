// spec: practice-software-testing-test-plan.md
// seed: seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Edge Cases and Negative Testing', () => {
  test('Out of Stock Scenarios', async ({ page }) => {
    // 1. Attempt to add out of stock items to cart
    await page.goto('https://practicesoftwaretesting.com/product/01K893MYYEEPV7EPWV64445TP8');
    await new Promise(f => setTimeout(f, 3 * 1000));

    // 2. Test behavior when stock runs out during shopping
    await expect(page.getByText('Out of stock')).toBeVisible();

    // 3. Verify out of stock product display
    const addToCartButton = page.locator('[data-test="add-to-cart"]');
    await expect(addToCartButton).toBeDisabled();

    // 4. Test notification systems for stock updates
    await expect(page.getByText('Email me when available')).toBeVisible();
    
    await page.locator('[data-test="stock-notification-email"]').fill('test@example.com');
    await page.locator('[data-test="notify-me"]').click();
    await expect(page.getByText('You will be notified when this item is back in stock')).toBeVisible();
  });

  test('Data Boundary Testing', async ({ page }) => {
    // 1. Test extremely long product searches
    await page.goto('https://practicesoftwaretesting.com/');
    await new Promise(f => setTimeout(f, 3 * 1000));

    const veryLongSearch = 'a'.repeat(1000);
    await page.locator('[data-test="search-query"]').fill(veryLongSearch);
    await page.locator('[data-test="search-submit"]').click();
    
    // Should handle gracefully
    await expect(page.getByText('Search term too long')).toBeVisible();

    // 2. Test very large quantities in cart
    await page.goto('https://practicesoftwaretesting.com/product/01K8972SQAS99C541EZBMQC1PF');
    await new Promise(f => setTimeout(f, 3 * 1000));

    await page.locator('[data-test="quantity"]').fill('999999');
    await page.locator('[data-test="add-to-cart"]').click();
    await expect(page.getByText('Quantity exceeds available stock')).toBeVisible();

    // 3. Test form inputs at character limits
    await page.goto('https://practicesoftwaretesting.com/contact');
    
    const maxLengthMessage = 'a'.repeat(5000);
    await page.locator('[data-test="message"]').fill(maxLengthMessage);
    await expect(page.getByText('Message too long')).toBeVisible();

    // 4. Test price filter edge values
    await page.goto('https://practicesoftwaretesting.com/');
    await new Promise(f => setTimeout(f, 3 * 1000));

    // Set minimum price to maximum value
    const priceSlider = page.locator('[data-test="price-slider-min"]');
    await priceSlider.fill('999999');
    // Should handle boundary gracefully
    await expect(page.getByText('No products found in this price range')).toBeVisible();
  });

  test('Network and Connectivity Issues', async ({ page }) => {
    // 1. Test behavior with intermittent connectivity
    await page.goto('https://practicesoftwaretesting.com/');
    await new Promise(f => setTimeout(f, 3 * 1000));

    // Simulate offline mode
    await page.context().setOffline(true);

    // 2. Test form submission during network loss
    await page.goto('https://practicesoftwaretesting.com/contact');
    await page.locator('[data-test="first-name"]').fill('Test');
    await page.locator('[data-test="last-name"]').fill('User');
    await page.locator('[data-test="email"]').fill('test@example.com');
    await page.locator('[data-test="subject"]').selectOption('customer-service');
    await page.locator('[data-test="message"]').fill('Test message');
    
    await page.locator('[data-test="contact-submit"]').click();

    // 3. Verify graceful degradation of dynamic features
    await expect(page.getByText('Network error - please try again')).toBeVisible();

    // 4. Test offline functionality (if supported)
    await expect(page.getByText('You appear to be offline')).toBeVisible();

    // Restore connectivity
    await page.context().setOffline(false);
    
    // Verify recovery
    await page.reload();
    await new Promise(f => setTimeout(f, 3 * 1000));
    await expect(page.getByRole('img', { name: 'Banner' })).toBeVisible();
  });

  test('Invalid URL and 404 Error Handling', async ({ page }) => {
    // 1. Test 404 error handling by visiting invalid URLs
    await page.goto('https://practicesoftwaretesting.com/invalid-page');
    
    // 2. Verify 404 pages provide helpful navigation
    await expect(page.getByRole('heading', { name: 'Page Not Found' })).toBeVisible();
    await expect(page.getByText('404')).toBeVisible();
    await expect(page.locator('[data-test="back-to-home"]')).toBeVisible();
    
    // Test navigation back to home
    await page.locator('[data-test="back-to-home"]').click();
    await expect(page).toHaveURL('/');

    // Test invalid product URLs
    await page.goto('https://practicesoftwaretesting.com/product/invalid-product-id');
    await expect(page.getByText('Product not found')).toBeVisible();
    await expect(page.locator('[data-test="browse-products"]')).toBeVisible();
  });

  test('SQL Injection and XSS Prevention', async ({ page }) => {
    // 1. Test form inputs with special characters and scripts
    await page.goto('https://practicesoftwaretesting.com/');
    await new Promise(f => setTimeout(f, 3 * 1000));

    // 2. Attempt SQL injection in search fields
    const sqlInjection = "'; DROP TABLE products; --";
    await page.locator('[data-test="search-query"]').fill(sqlInjection);
    await page.locator('[data-test="search-submit"]').click();
    
    // Should be safely handled
    await expect(page.getByText('No products found')).toBeVisible();
    
    // Site should still be functional
    await page.goto('https://practicesoftwaretesting.com/');
    await new Promise(f => setTimeout(f, 3 * 1000));
    await expect(page.getByRole('img', { name: 'Banner' })).toBeVisible();

    // 3. Test XSS attempts
    await page.goto('https://practicesoftwaretesting.com/contact');
    
    const xssScript = '<script>alert("xss")</script>';
    await page.locator('[data-test="first-name"]').fill(xssScript);
    await page.locator('[data-test="last-name"]').fill('User');
    await page.locator('[data-test="email"]').fill('test@example.com');
    await page.locator('[data-test="subject"]').selectOption('customer-service');
    await page.locator('[data-test="message"]').fill(xssScript);
    
    await page.locator('[data-test="contact-submit"]').click();
    
    // 4. Verify output encoding in user-generated content
    // Script should not execute - form should handle safely
    await expect(page.getByText('Message sent successfully')).toBeVisible();
    
    // No alert should have appeared
    page.on('dialog', dialog => {
      test.fail('XSS script executed - security vulnerability detected');
    });
  });
});