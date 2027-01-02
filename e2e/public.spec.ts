import { test, expect } from "@playwright/test";

test("public pages use the verified Rifa identity without internal placeholders", async ({ page }) => {
  for (const path of ["/", "/profil", "/area-pendampingan", "/layanan", "/konsultasi", "/privasi", "/syarat-ketentuan", "/kebijakan-pembatalan", "/darurat"]) {
    await page.goto(path);
    await expect(page.locator("body")).not.toContainText("XXXXX");
    await expect(page.getByRole("link", { name: /Rifa Psikolog/i })).toBeVisible();
  }
  await expect(page.getByText("TAHAP 1 DARI 5")).toBeVisible();
});

test("home page exposes the complete anchored journey", async ({ page }) => {
  await page.goto("/");
  for (const id of ["tentang", "proses", "area", "layanan", "alur", "faq", "kontak"]) {
    await expect(page.locator(`#${id}`)).toBeVisible();
  }
  await expect(page.getByRole("link", { name: "Tentang" }).first()).toHaveAttribute("href", "/#tentang");
  await expect(page.getByText("Pembayaran manual", { exact: true })).toBeVisible();
  await expect(page.getByText("Situs ini bukan layanan darurat.", { exact: true }).first()).toBeVisible();
  await expect(page.locator(".tide-progress")).toBeVisible();
  const tideToggle = page.getByRole("button", { name: "Buka catatan" });
  await expect(tideToggle).toHaveAttribute("aria-expanded", "false");
  await tideToggle.click();
  await expect(tideToggle).toHaveAttribute("aria-expanded", "true");
  await expect(page.getByText("Perhatikan satu hal di sekitar Anda yang terasa stabil dan nyata saat ini.")).toBeVisible();
});

test("home page remains usable at 320px", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.getByRole("button", { name: "Buka menu" })).toBeVisible();
  const dimensions = await page.evaluate(() => ({ scroll: document.documentElement.scrollWidth, client: document.documentElement.clientWidth }));
  expect(dimensions.scroll).toBeLessThanOrEqual(dimensions.client);
});
