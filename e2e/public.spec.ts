import { test, expect } from "@playwright/test";

test("public pages use the verified Rifa identity without internal placeholders", async ({ page }) => {
  for (const path of ["/", "/profil", "/area-pendampingan", "/layanan", "/konsultasi", "/privasi", "/syarat-ketentuan", "/kebijakan-pembatalan", "/darurat"]) {
    await page.goto(path);
    await expect(page.locator("body")).not.toContainText("XXXXX");
    await expect(page.getByRole("link", { name: /Rifa Psikolog/i })).toBeVisible();
  }
  await expect(page.getByText("TAHAP 1 DARI 5")).toBeVisible();
});

test("home page remains usable at 320px", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.getByRole("button", { name: "Buka menu" })).toBeVisible();
  await expect(page.locator("body")).not.toHaveJSProperty("scrollWidth", 0);
  const dimensions = await page.evaluate(() => ({ scroll: document.documentElement.scrollWidth, client: document.documentElement.clientWidth }));
  expect(dimensions.scroll).toBeLessThanOrEqual(dimensions.client);
});
