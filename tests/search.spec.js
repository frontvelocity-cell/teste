const { test, expect } = require('@playwright/test');

test.describe('Google Search Functionality', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should perform a basic search', async ({ page }) => {
    // Wait for search input to be ready
    const searchInput = page.locator('input[name="q"], textarea[name="q"]');
    await searchInput.waitFor({ state: 'visible', timeout: 15000 });
    
    // Perform search
    await searchInput.fill('Playwright testing framework');
    await searchInput.press('Enter');
    
    // Wait for results page to load
    await page.waitForLoadState('networkidle', { timeout: 30000 });
    
    // Verify we're on search results page
    await expect(page).toHaveURL(/.*\/search.*/);
    
    // Check for search results
    const resultsContainer = page.locator('#search, #rso');
    await expect(resultsContainer).toBeVisible({ timeout: 15000 });
    
    // Verify search results are present
    const searchResults = page.locator('div[data-ved] h3, .g h3');
    await expect(searchResults.first()).toBeVisible({ timeout: 10000 });
    
    // Check that multiple results exist
    const resultCount = await searchResults.count();
    expect(resultCount).toBeGreaterThan(0);
  });

  test('should show search suggestions', async ({ page }) => {
    const searchInput = page.locator('input[name="q"], textarea[name="q"]');
    await searchInput.waitFor({ state: 'visible', timeout: 15000 });
    
    // Start typing to trigger suggestions
    await searchInput.click();
    await searchInput.type('playwright', { delay: 100 });
    
    // Wait for suggestions to appear
    await page.waitForTimeout(2000);
    
    // Look for suggestion dropdown
    const suggestions = page.locator('.aajZCb li, .erkvQe li, [role="listbox"] li');
    
    // Check if suggestions appeared (they may not always appear)
    const suggestionCount = await suggestions.count();
    
    // If suggestions appear, verify they contain our search term
    if (suggestionCount > 0) {
      await expect(suggestions.first()).toBeVisible();
    }
  });

  test('should handle "I\'m Feeling Lucky" button', async ({ page }) => {
    const searchInput = page.locator('input[name="q"], textarea[name="q"]');
    await searchInput.waitFor({ state: 'visible', timeout: 15000 });
    
    // Enter search term
    await searchInput.fill('GitHub');
    
    // Wait for Lucky button to be visible
    const luckyButton = page.locator('input[value="I\'m Feeling Lucky"], input[aria-label="I\'m Feeling Lucky"]');
    await expect(luckyButton).toBeVisible({ timeout: 10000 });
    
    // Click I'm Feeling Lucky (this will redirect to the first result)
    await luckyButton.click();
    
    // Wait for navigation
    await page.waitForLoadState('networkidle', { timeout: 30000 });
    
    // Verify we were redirected away from Google
    const currentUrl = page.url();
    expect(currentUrl).not.toContain('google.com/search');
  });

  test('should handle empty search', async ({ page }) => {
    const searchInput = page.locator('input[name="q"], textarea[name="q"]');
    await searchInput.waitFor({ state: 'visible', timeout: 15000 });
    
    // Try to search with empty input
    await searchInput.click();
    await searchInput.press('Enter');
    
    // Should remain on homepage or show minimal results
    await page.waitForTimeout(2000);
    
    // Verify we're still on Google domain
    expect(page.url()).toContain('google.com');
  });

  test('should handle special characters in search', async ({ page }) => {
    const searchInput = page.locator('input[name="q"], textarea[name="q"]');
    await searchInput.waitFor({ state: 'visible', timeout: 15000 });
    
    // Search with special characters
    const specialQuery = 'test "exact phrase" -exclude +include';
    await searchInput.fill(specialQuery);
    await searchInput.press('Enter');
    
    // Wait for results
    await page.waitForLoadState('networkidle', { timeout: 30000 });
    
    // Verify search was performed
    await expect(page).toHaveURL(/.*\/search.*/);
    
    // Check search input in results page contains our query
    const resultsSearchInput = page.locator('input[name="q"], textarea[name="q"]');
    await expect(resultsSearchInput).toHaveValue(specialQuery);
  });
});