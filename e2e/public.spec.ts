import { test, expect } from "@playwright/test";
test("public home and consultation flow render", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("link", { name: /Mulai konsultasi/ }),
  ).toBeVisible();
  await page.goto("/konsultasi");
  await expect(page.getByText("TAHAP 1 DARI 5")).toBeVisible();
});
