// spec: practice-software-testing-test-plan.md
// seed: seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Contact Form Functionality', () => {
  test('Contact Form - Valid Submission', async ({ page }) => {
    // 1. Navigate to /contact
    await page.goto('https://practicesoftwaretesting.com/contact');

    // 2. Fill in all required fields
    await page.locator('[data-test="first-name"]').fill('Test');
    await page.locator('[data-test="last-name"]').fill('User');
    await page.locator('[data-test="email"]').fill('test.user@example.com');
    
    // Select subject from dropdown
    await page.locator('[data-test="subject"]').selectOption('customer-service');
    
    // Fill message field
    await page.locator('[data-test="message"]').fill('This is a test message for customer service.');

    // 3. Click "Send" button
    await page.locator('[data-test="contact-submit"]').click();

    // Expected Results: Form submits successfully
    await expect(page.getByText('Message sent successfully')).toBeVisible();
  });

  test('Contact Form - Validation Testing', async ({ page }) => {
    // 1. Navigate to /contact
    await page.goto('https://practicesoftwaretesting.com/contact');

    // 2. Attempt to submit form with empty required fields
    await page.locator('[data-test="contact-submit"]').click();

    // 3. Verify validation messages
    await expect(page.getByText('First name is required')).toBeVisible();
    await expect(page.getByText('Last name is required')).toBeVisible();
    await expect(page.getByText('Email is required')).toBeVisible();
    await expect(page.getByText('Message is required')).toBeVisible();

    // 4. Test invalid email format
    await page.locator('[data-test="email"]').fill('invalid-email-format');
    await page.locator('[data-test="contact-submit"]').click();
    await expect(page.getByText('Email format is invalid')).toBeVisible();

    // 5. Test extremely long message content
    const longMessage = 'a'.repeat(5000);
    await page.locator('[data-test="message"]').fill(longMessage);
    await expect(page.getByText('Message too long')).toBeVisible();

    // 6. Test special characters in name fields
    await page.locator('[data-test="first-name"]').fill('Test@#$%');
    await page.locator('[data-test="last-name"]').fill('User@#$%');
    await expect(page.getByText('Special characters not allowed')).toBeVisible();
  });

  test('File Attachment Functionality', async ({ page }) => {
    // 1. Navigate to /contact
    await page.goto('https://practicesoftwaretesting.com/contact');

    // 2. Click "Attachment" button
    const attachmentButton = page.locator('[data-test="attachment"]');
    await expect(attachmentButton).toBeVisible();

    // 3. Attempt to upload a .txt file (0kb as specified)
    const fileInput = page.locator('input[type="file"]');
    
    // Create a temporary 0kb .txt file for testing
    await fileInput.setInputFiles({
      name: 'test.txt',
      mimeType: 'text/plain',
      buffer: Buffer.from('')
    });

    // 4. Verify file upload acceptance
    await expect(page.getByText('test.txt')).toBeVisible();

    // 5. Test with invalid file types (.jpg, .pdf)
    await fileInput.setInputFiles({
      name: 'test.jpg',
      mimeType: 'image/jpeg',
      buffer: Buffer.from('fake image content')
    });

    // 6. Test with files larger than 0kb
    await expect(page.getByText('Only txt files are allowed')).toBeVisible();
    
    await fileInput.setInputFiles({
      name: 'large.txt',
      mimeType: 'text/plain',
      buffer: Buffer.from('This file is larger than 0kb')
    });
    await expect(page.getByText('File must be 0kb')).toBeVisible();
  });

  test('Subject Categorization', async ({ page }) => {
    // 1. Navigate to /contact
    await page.goto('https://practicesoftwaretesting.com/contact');

    // 2. Test all subject dropdown options
    const subjectDropdown = page.locator('[data-test="subject"]');
    await expect(subjectDropdown).toBeVisible();

    // Test each subject option
    const subjects = [
      'customer-service',
      'webmaster',
      'return',
      'payments',
      'warranty',
      'order-status'
    ];

    for (const subject of subjects) {
      await subjectDropdown.selectOption(subject);
      await expect(subjectDropdown).toHaveValue(subject);
    }

    // 3. Verify each option can be selected
    await subjectDropdown.selectOption('customer-service');
    await expect(subjectDropdown).toHaveValue('customer-service');
    
    await subjectDropdown.selectOption('webmaster');
    await expect(subjectDropdown).toHaveValue('webmaster');
    
    await subjectDropdown.selectOption('return');
    await expect(subjectDropdown).toHaveValue('return');
  });
});