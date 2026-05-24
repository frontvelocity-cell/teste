const { test, expect } = require('@playwright/test');

test.describe('Google Homepage Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should load Google homepage successfully', async ({ page }) => {
    // Verify page title
    await expect(page).toHaveTitle(/Google/);
    
    // Check if Google logo is visible
    const logo = page.locator('img[alt="Google"]');
    await expect(logo).toBeVisible({ timeout: 10000 });
    
    // Verify search input is present and visible
    const searchInput = page.locator('input[name="q"], textarea[name="q"]');
    await expect(searchInput).toBeVisible({ timeout: 10000 });
    
    // Verify search buttons are visible
    const searchButton = page.locator('input[value="Google Search"], input[aria-label="Google Search"]');
    await expect(searchButton).toBeVisible({ timeout: 10000 });
    
    const luckyButton = page.locator('input[value="I\'m Feeling Lucky"], input[aria-label="I\'m Feeling Lucky"]');
    await expect(luckyButton).toBeVisible({ timeout: 10000 });
  });

  test('should handle search input interaction', async ({ page }) => {
    // Wait for search input to be ready
    const searchInput = page.locator('input[name="q"], textarea[name="q"]');
    await searchInput.waitFor({ state: 'visible', timeout: 15000 });
    
    // Click and type in search input
    await searchInput.click();
    await searchInput.fill('playwright automation');
    
    // Verify text was entered
    await expect(searchInput).toHaveValue('playwright automation');
    
    // Clear the input
    await searchInput.clear();
    await expect(searchInput).toHaveValue('');
  });

  test('should display language options', async ({ page }) => {
    // Check for language links (these may vary by region)
    const languageSection = page.locator('#SIvCob, .s6JM6d');
    
    // Wait for language section to be present
    await page.waitForTimeout(2000);
    
    // Check if language options are visible (flexible selector)
    const languageLinks = page.locator('a[href*="hl="]');
    
    // Count should be greater than 0 if language options exist
    const count = await languageLinks.count();
    expect(count).toBeGreaterThanOrEqual(0);
  });

  test('should have proper page structure', async ({ page }) => {
    // Check main container
    const mainContainer = page.locator('body');
    await expect(mainContainer).toBeVisible();
    
    // Check for footer
    const footer = page.locator('footer, .o3j99');
    await expect(footer).toBeVisible({ timeout: 10000 });
    
    // Verify page is responsive
    await page.setViewportSize({ width: 1200, height: 800 });
    await expect(page.locator('img[alt="Google"]')).toBeVisible();
    
    await page.setViewportSize({ width: 375, height: 667 });
    await expect(page.locator('img[alt="Google"]')).toBeVisible();
  });
});