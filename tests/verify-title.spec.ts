import test, { expect } from "@playwright/test";

test("Verify app title", async ({ page }) => {
    await page.goto("https://playwright.dev")
    const title = await page.title()
    expect(title).toContain("Playwright");
});
