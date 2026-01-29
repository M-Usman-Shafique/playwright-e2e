import { test } from "@playwright/test";

test("Login and logout", async ({ page }) => {
  await page.goto("https://practicetestautomation.com/practice-test-login");

  const username = page.locator("#username");
  await username.pressSequentially("student", { delay: 300 });

  const password = page.locator("#password");
  await password.pressSequentially("Password123", { delay: 300 });

  await page.locator("#submit").click();

  await page.locator("text=Logged In Successfully").waitFor();

  await page.waitForTimeout(1000);

  await page.locator("text=Log out").click();

  await page.locator("#username").waitFor();

  await page.waitForTimeout(1000);

});

