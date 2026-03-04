import { test, expect } from '@playwright/test';

// Test suite for EPAM website client work navigation
test.describe('EPAM Client Work navigation', () => {
  test('Navigate to Client Work from Services and verify header', async ({ page }) => {
    // 1. Navigate to https://www.epam.com/
    await page.goto('https://www.epam.com/');

    // 2. Select "Services" from the header menu.
    // Try to find Services link in header and click
    const servicesMenu = page.getByRole('link', { name: /Services/i });
    await servicesMenu.scrollIntoViewIfNeeded();
    await servicesMenu.click();

    // 3. Click the "Explore Our Client Work" link.
    const exploreLink = page.getByRole('link', { name: /Explore our client work/i });
    await expect(exploreLink).toBeVisible({ timeout: 5000 });
    await exploreLink.click();

    // 4. Verify that the "Client Work" text is visible on the page.
    await expect(page.locator('text=Client Work')).toBeVisible({ timeout: 10000 });
  });
});
