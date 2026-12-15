import { test, expect } from "@playwright/test";

const email = process.env.TEST_EMAIL;
const password = process.env.TEST_PASSWORD;

test.describe("Login page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/login/");
  });

  test("user can log in with valid credentials", async ({ page }) => {
    await page.fill('input[name="email"]', email);
    await page.fill('input[name="password"]', password);
    await page.click('button[type="submit"]');

    await expect(page).not.toHaveURL(/login/);
  });

  test("user see an error message with invalid credentials", async ({ page }) => {
    await page.fill('input[name="email"]', "invalid@stud.noroff.no");
    await page.fill('input[name="password"]', "invalidpassword123");
    await page.click('button[type="submit"]');

    await expect(page.locator("#message-container")).not.toBeEmpty();
  });
});
