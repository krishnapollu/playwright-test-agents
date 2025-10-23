// spec: practice-software-testing-test-plan.md
// seed: seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('User Registration and Authentication', () => {
  test('User Registration - Valid Data', async ({ page }) => {
    // 1. Navigate to /auth/register
    await page.goto('https://practicesoftwaretesting.com/auth/register');

    // 2. Fill in all required fields with valid data
    await page.locator('[data-test="first-name"]').fill('John');
    await page.locator('[data-test="last-name"]').fill('Doe');
    await page.locator('[data-test="dob"]').fill('1990-01-01');
    await page.locator('[data-test="address"]').fill('123 Main Street');
    await page.locator('[data-test="postcode"]').fill('12345');
    await page.locator('[data-test="city"]').fill('Anytown');
    await page.locator('[data-test="state"]').fill('CA');
    await page.locator('[data-test="country"]').selectOption('US');
    await page.locator('[data-test="phone"]').fill('555-123-4567');
    
    // Generate unique email for each test run
    const timestamp = Date.now();
    await page.locator('[data-test="email"]').fill(`john.doe.test.${timestamp}@example.com`);
    await page.locator('[data-test="password"]').fill('TestPass123!');

    // 3. Click "Register" button
    await page.locator('[data-test="register-submit"]').click();

    // Expected Results: Registration completes successfully
    await expect(page).toHaveURL(/\/auth\/login/);
    await expect(page.getByText('Registration successful')).toBeVisible();
  });

  test('User Registration - Invalid Data Validation', async ({ page }) => {
    // 1. Navigate to /auth/register
    await page.goto('https://practicesoftwaretesting.com/auth/register');

    // 2. Submit form with empty required fields
    await page.locator('[data-test="register-submit"]').click();

    // 3. Verify validation messages appear
    await expect(page.getByText('First name is required')).toBeVisible();
    await expect(page.getByText('Last name is required')).toBeVisible();
    await expect(page.getByText('Email is required')).toBeVisible();

    // 4. Test invalid email format: "invalid-email"
    await page.locator('[data-test="email"]').fill('invalid-email');
    await page.locator('[data-test="register-submit"]').click();
    await expect(page.getByText('Email format is invalid')).toBeVisible();

    // 5. Test weak password: "123"
    await page.locator('[data-test="password"]').fill('123');
    await expect(page.getByText('Password must be at least 8 characters')).toBeVisible();

    // 6. Test invalid date format: "invalid-date"
    await page.locator('[data-test="dob"]').fill('invalid-date');
    await expect(page.getByText('Date format is invalid')).toBeVisible();

    // 7. Test invalid phone number format
    await page.locator('[data-test="phone"]').fill('invalid-phone');
    await expect(page.getByText('Phone format is invalid')).toBeVisible();
  });

  test('Password Strength Validation', async ({ page }) => {
    // 1. Navigate to /auth/register
    await page.goto('https://practicesoftwaretesting.com/auth/register');

    // 2. Test various password combinations
    const passwordField = page.locator('[data-test="password"]');
    
    // "weak" (should show Weak)
    await passwordField.fill('weak');
    await expect(page.getByText('Weak')).toBeVisible();

    // "Password1" (should show Moderate)
    await passwordField.fill('Password1');
    await expect(page.getByText('Moderate')).toBeVisible();

    // "StrongPass123!" (should show Strong/Very Strong)
    await passwordField.fill('StrongPass123!');
    await expect(page.getByText('Strong')).toBeVisible();

    // 3. Verify password requirements list is displayed
    await expect(page.getByText('Be at least 8 characters long')).toBeVisible();
    await expect(page.getByText('Contain both uppercase and lowercase letters')).toBeVisible();
    await expect(page.getByText('Include at least one number')).toBeVisible();
    await expect(page.getByText('Have at least one special symbol')).toBeVisible();

    // 4. Check that all requirements are met for strong passwords
    await expect(page.locator('.password-strength-indicator .strong')).toBeVisible();
  });

  test('User Login - Valid Credentials', async ({ page }) => {
    // 1. Navigate to /auth/login
    await page.goto('https://practicesoftwaretesting.com/auth/login');

    // 2. Enter valid email address in email field
    await page.locator('[data-test="email"]').fill('customer@practicesoftwaretesting.com');

    // 3. Enter corresponding password
    await page.locator('[data-test="password"]').fill('welcome01');

    // 4. Click "Login" button
    await page.locator('[data-test="login-submit"]').click();

    // 5. Verify successful login and redirection
    await expect(page).toHaveURL('/account');
    await expect(page.getByText('My account')).toBeVisible();
    await expect(page.locator('[data-test="nav-user-menu"]')).toBeVisible();
  });

  test('User Login - Invalid Credentials', async ({ page }) => {
    // 1. Navigate to /auth/login
    await page.goto('https://practicesoftwaretesting.com/auth/login');

    // 2. Enter invalid email: "nonexistent@example.com"
    await page.locator('[data-test="email"]').fill('nonexistent@example.com');

    // 3. Enter any password
    await page.locator('[data-test="password"]').fill('wrongpassword');

    // 4. Click "Login" button
    await page.locator('[data-test="login-submit"]').click();

    // 5. Verify error message is displayed
    await expect(page.getByText('Invalid email or password')).toBeVisible();

    // 6. Test with valid email but wrong password
    await page.locator('[data-test="email"]').fill('customer@practicesoftwaretesting.com');
    await page.locator('[data-test="password"]').fill('wrongpassword');
    await page.locator('[data-test="login-submit"]').click();
    await expect(page.getByText('Invalid email or password')).toBeVisible();
  });

  test('Password Reset Functionality', async ({ page }) => {
    // 1. Navigate to /auth/login
    await page.goto('https://practicesoftwaretesting.com/auth/login');

    // 2. Click "Forgot your Password?" link
    await page.locator('[data-test="forgot-password-link"]').click();

    // 3. Verify navigation to /auth/forgot-password
    await expect(page).toHaveURL('/auth/forgot-password');

    // 4. Enter valid email address in reset field
    await page.locator('[data-test="email"]').fill('customer@practicesoftwaretesting.com');

    // 5. Click "Set New Password" button
    await page.locator('[data-test="forgot-password-submit"]').click();

    // 6. Verify appropriate response/confirmation
    await expect(page.getByText('Password reset instructions sent')).toBeVisible();
  });

  test('Google Sign-In Integration', async ({ page }) => {
    // 1. Navigate to /auth/login
    await page.goto('https://practicesoftwaretesting.com/auth/login');

    // 2. Click "Sign in with Google" button
    const googleSignInButton = page.locator('[data-test="google-signin"]');
    await expect(googleSignInButton).toBeVisible();

    // 3. Verify Google authentication popup/redirect occurs
    const [popup] = await Promise.all([
      page.waitForEvent('popup'),
      googleSignInButton.click()
    ]);

    // 4. Test Google authentication flow (if possible in test environment)
    await expect(popup).toHaveURL(/accounts\.google\.com/);
  });
});