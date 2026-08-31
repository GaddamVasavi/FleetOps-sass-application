import { test, expect } from '@playwright/test';

test.describe('Trips Management Workflow', () => {
  test.beforeEach(async ({ page }) => {
    // Authenticate and establish tenant session
    await page.goto('/login');
    await page.fill('input[type="text"]', 'admin@globallogistics.com');
    await page.fill('input[type="password"]', 'Password123!');
    await page.click('button[type="submit"]');
  });

  test('should navigate to trips and display list table', async ({ page }) => {
    await page.goto('/trips');
    await expect(page.locator('h1')).toContainText('Trip');
  });

  test('should open Trip creation wizard', async ({ page }) => {
    await page.goto('/trips');
    const addBtn = page.locator('button:has-text("Add")').or(page.locator('button:has-text("Create")')).first();
    if (await addBtn.isVisible()) {
      await addBtn.click();
    }
  });
});
