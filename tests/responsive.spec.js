const { test, expect } = require('@playwright/test');

test.describe('Google Responsive Design Tests', () => {
  const viewports = [
    { name: 'Desktop', width: 1920, height: 1080 },
    { name: 'Laptop', width: 1366, height: 768 },
    { name: 'Tablet', width: 768, height: 1024 },
    { name: 'Mobile', width: 375, height: 667 },
    { name: 'Small Mobile', width: 320, height: 568 }
  ];

  viewports.forEach(({ name, width, height }) => {
    test(`should display correctly on ${name} (${width}x${height})`, async ({ page }) => {
      // Set viewport
      await page.setViewportSize({ width, height });
      
      // Navigate to homepage
      await page.goto('/');
      
      // Wait for page to load
      await page.waitForLoadState('networkidle', { timeout: 30000 });
      
      // Check Google logo visibility
      const logo = page.locator('img[alt="Google"]');
      await expect(logo).toBeVisible({ timeout: 10000 });
      
      // Check search input visibility and functionality
      const searchInput = page.locator('input[name="q"], textarea[name="q"]');
      await expect(searchInput).toBeVisible({ timeout: 10000 });
      
      // Verify search input is clickable
      await searchInput.click();
      
      // Check search buttons (they might be hidden on very small screens)
      const searchButton = page.locator('input[value="Google Search"], input[aria-label="Google Search"]');
      
      if (width >= 375) {
        await expect(searchButton).toBeVisible({ timeout: 10000 });
      }
      
      // Test search functionality
      await searchInput.fill('responsive test');
      await searchInput.press('Enter');
      
      // Wait for search results
      await page.waitForLoadState('networkidle', { timeout: 30000 });
      
      // Verify search results page loads correctly
      expect(page.url()).toContain('/search');
      
      // Check search results are visible
      const resultsContainer = page.locator('#search, #rso');
      await expect(resultsContainer).toBeVisible({ timeout: 15000 });
    });
  });

  test('should handle orientation change on mobile', async ({ page }) => {
    // Start in portrait
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/');
    
    // Verify elements are visible in portrait
    const logo = page.locator('img[alt="Google"]');
    await expect(logo).toBeVisible({ timeout: 10000 });
    
    const searchInput = page.locator('input[name="q"], textarea[name="q"]');
    await expect(searchInput).toBeVisible({ timeout: 10000 });
    
    // Switch to landscape
    await page.setViewportSize({ width: 667, height: 375 });
    
    // Wait for reflow
    await page.waitForTimeout(1000);
    
    // Verify elements are still visible in landscape
    await expect(logo).toBeVisible({ timeout: 10000 });
    await expect(searchInput).toBeVisible({ timeout: 10000 });
    
    // Test search functionality in landscape
    await searchInput.fill('landscape test');
    await searchInput.press('Enter');
    
    await page.waitForLoadState('networkidle', { timeout: 30000 });
    expect(page.url()).toContain('/search');
  });

  test('should handle touch interactions on mobile', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/');
    
    // Wait for page load
    await page.waitForLoadState('networkidle', { timeout: 30000 });
    
    const searchInput = page.locator('input[name="q"], textarea[name="q"]');
    await searchInput.waitFor({ state: 'visible', timeout: 15000 });
    
    // Simulate touch tap
    await searchInput.tap();
    
    // Verify input is focused (cursor should be visible)
    await expect(searchInput).toBeFocused();
    
    // Type with touch keyboard simulation
    await searchInput.fill('touch test');
    
    // Verify text was entered
    await expect(searchInput).toHaveValue('touch test');
    
    // Submit search
    await searchInput.press('Enter');
    
    // Verify search results
    await page.waitForLoadState('networkidle', { timeout: 30000 });
    expect(page.url()).toContain('/search');
  });

  test('should maintain functionality across different zoom levels', async ({ page }) => {
    await page.goto('/');
    
    // Test different zoom levels
    const zoomLevels = [0.5, 0.75, 1.0, 1.25, 1.5, 2.0];
    
    for (const zoom of zoomLevels) {
      // Set zoom level
      await page.evaluate((zoomLevel) => {
        document.body.style.zoom = zoomLevel;
      }, zoom);
      
      // Wait for reflow
      await page.waitForTimeout(500);
      
      // Check that main elements are still visible
      const logo = page.locator('img[alt="Google"]');
      await expect(logo).toBeVisible({ timeout: 10000 });
      
      const searchInput = page.locator('input[name="q"], textarea[name="q"]');
      await expect(searchInput).toBeVisible({ timeout: 10000 });
      
      // Test basic interaction
      await searchInput.click();
      await searchInput.fill(`zoom test ${zoom}`);
      await expect(searchInput).toHaveValue(`zoom test ${zoom}`);
      await searchInput.clear();
    }
    
    // Reset zoom
    await page.evaluate(() => {
      document.body.style.zoom = 1.0;
    });
  });

  test('should handle high DPI displays', async ({ page }) => {
    // Set high DPI viewport
    await page.setViewportSize({ width: 1920, height: 1080 });
    
    // Simulate high DPI
    await page.evaluate(() => {
      Object.defineProperty(window, 'devicePixelRatio', {
        value: 2,
        writable: true
      });
    });
    
    await page.goto('/');
    
    // Verify elements render correctly on high DPI
    const logo = page.locator('img[alt="Google"]');
    await expect(logo).toBeVisible({ timeout: 10000 });
    
    // Check if images are crisp by verifying they load
    await expect(logo).toHaveAttribute('src');
    
    const searchInput = page.locator('input[name="q"], textarea[name="q"]');
    await expect(searchInput).toBeVisible({ timeout: 10000 });
    
    // Test functionality
    await searchInput.fill('high dpi test');
    await searchInput.press('Enter');
    
    await page.waitForLoadState('networkidle', { timeout: 30000 });
    expect(page.url()).toContain('/search');
  });
});