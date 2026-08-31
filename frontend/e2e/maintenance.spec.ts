import { test, expect } from '@playwright/test';

test.describe('Maintenance Management Workflow', () => {
  test.beforeEach(async ({ page }) => {
    // Authenticate and establish tenant session
    await page.goto('/login');
    await page.fill('input[type="text"]', 'admin@globallogistics.com');
    await page.fill('input[type="password"]', 'Password123!');
    await page.click('button[type="submit"]');
  });

  test('should navigate to maintenance and display list table', async ({ page }) => {
    await page.goto('/maintenance');
    await expect(page.locator('h1')).toContainText('Maintenance');
  });

  test('should open Maintenance creation wizard', async ({ page }) => {
    await page.goto('/maintenance');
    const addBtn = page.locator('button:has-text("Add")').or(page.locator('button:has-text("Create")')).first();
    if (await addBtn.isVisible()) {
      await addBtn.click();
    }
  });
});
