import { test, expect } from "@playwright/test";
test("public pages render without internal placeholders", async ({ page }) => {
  for (const path of ["/", "/profil", "/area-pendampingan", "/layanan", "/konsultasi", "/privasi", "/syarat-ketentuan", "/kebijakan-pembatalan", "/darurat"]) {
    await page.goto(path);
    await expect(page.locator("body")).not.toContainText("XXXXX");
  }
  await expect(page.getByText("TAHAP 1 DARI 5")).toBeVisible();
});
