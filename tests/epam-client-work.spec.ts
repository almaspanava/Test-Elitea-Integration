import { test, expect } from '@playwright/test';

test.describe('EPAM - Client Work navigation', () => {
  test('navigates to EPAM, opens Services and verifies Client Work page', async ({ page }) => {
    // Navigate to EPAM homepage
    await page.goto('https://www.epam.com/');
    await page.waitForLoadState('networkidle');

    // Open the Services menu from the header
    await page.getByRole('link', { name: /Services/i }).click();

    // Click the "Explore Our Client Work" link
    await page.getByRole('link', { name: /Explore Our Client Work/i }).click();

    // Verify the "Client Work" text is visible on the page
    await expect(page.getByText(/Client Work/i)).toBeVisible();
  });
});
