const { test, expect } = require('@playwright/test');

test.describe('Google Navigation Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should navigate to Google Images', async ({ page }) => {
    // Look for Images link
    const imagesLink = page.locator('a[href*="tbm=isch"], a:has-text("Images")');
    
    // Wait for the link to be visible
    await imagesLink.waitFor({ state: 'visible', timeout: 15000 });
    
    // Click Images link
    await imagesLink.click();
    
    // Wait for navigation
    await page.waitForLoadState('networkidle', { timeout: 30000 });
    
    // Verify we're on Images page
    expect(page.url()).toContain('tbm=isch');
    
    // Verify page title
    await expect(page).toHaveTitle(/Images/);
  });

  test('should access Google Apps menu', async ({ page }) => {
    // Look for Google apps menu (9 dots icon)
    const appsMenu = page.locator('[aria-label="Google apps"], [title="Google apps"], .gb_A');
    
    // Wait for apps menu to be visible
    await appsMenu.waitFor({ state: 'visible', timeout: 15000 });
    
    // Click on apps menu
    await appsMenu.click();
    
    // Wait for menu to open
    await page.waitForTimeout(2000);
    
    // Check if menu items are visible
    const menuItems = page.locator('[role="menu"] a, .gb_j a');
    
    // Verify menu opened with items
    const itemCount = await menuItems.count();
    expect(itemCount).toBeGreaterThan(0);
  });

  test('should handle sign in link', async ({ page }) => {
    // Look for Sign In link
    const signInLink = page.locator('a:has-text("Sign in"), [aria-label="Sign in"]');
    
    // Check if sign in link exists and is visible
    await signInLink.waitFor({ state: 'visible', timeout: 15000 });
    
    // Click sign in
    await signInLink.click();
    
    // Wait for navigation to accounts page
    await page.waitForLoadState('networkidle', { timeout: 30000 });
    
    // Verify we're on Google accounts page
    expect(page.url()).toContain('accounts.google.com');
  });

  test('should navigate to different Google services', async ({ page }) => {
    // Test navigation to Gmail (if link exists)
    const gmailLink = page.locator('a[href*="mail.google.com"], a:has-text("Gmail")');
    
    if (await gmailLink.count() > 0) {
      await gmailLink.first().click();
      await page.waitForLoadState('networkidle', { timeout: 30000 });
      expect(page.url()).toContain('mail.google.com');
      
      // Go back to homepage
      await page.goto('/');
    }
  });

  test('should handle footer links', async ({ page }) => {
    // Scroll to footer
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    
    // Wait for footer to be visible
    const footer = page.locator('footer, .o3j99');
    await expect(footer).toBeVisible({ timeout: 10000 });
    
    // Check for common footer links
    const aboutLink = page.locator('a:has-text("About"), a[href*="about"]');
    const privacyLink = page.locator('a:has-text("Privacy"), a[href*="privacy"]');
    const termsLink = page.locator('a:has-text("Terms"), a[href*="terms"]');
    
    // Verify footer links exist
    if (await aboutLink.count() > 0) {
      await expect(aboutLink.first()).toBeVisible();
    }
    
    if (await privacyLink.count() > 0) {
      await expect(privacyLink.first()).toBeVisible();
    }
    
    if (await termsLink.count() > 0) {
      await expect(termsLink.first()).toBeVisible();
    }
  });

  test('should handle browser back and forward navigation', async ({ page }) => {
    // Perform a search
    const searchInput = page.locator('input[name="q"], textarea[name="q"]');
    await searchInput.waitFor({ state: 'visible', timeout: 15000 });
    
    await searchInput.fill('test search');
    await searchInput.press('Enter');
    
    // Wait for search results
    await page.waitForLoadState('networkidle', { timeout: 30000 });
    
    // Verify we're on search results
    expect(page.url()).toContain('/search');
    
    // Go back to homepage
    await page.goBack();
    await page.waitForLoadState('networkidle', { timeout: 30000 });
    
    // Verify we're back on homepage
    await expect(page.locator('img[alt="Google"]')).toBeVisible({ timeout: 10000 });
    
    // Go forward again
    await page.goForward();
    await page.waitForLoadState('networkidle', { timeout: 30000 });
    
    // Verify we're back on search results
    expect(page.url()).toContain('/search');
  });
});