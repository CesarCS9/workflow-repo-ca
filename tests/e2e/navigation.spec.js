import { test, expect } from "@playwright/test";

test.describe("Navigation", () => {
  test("user can open the first venue and see the details page", async ({ page }) => {
    await page.goto("/");

    const firstVenue = page.locator("#venue-container a").first();
    await expect(firstVenue).toBeVisible();
    await firstVenue.click();

    await expect(page).toHaveURL(/venue/);
    await expect(page.locator("h1")).toContainText("Venue details");
  });
});
