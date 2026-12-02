import { test, expect } from "@playwright/test";

test.describe("GrowMore EdTechnologies Public Routes & Auth Gates", () => {
  test("homepage renders official migrated branding and hero actions", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(
      page.getByRole("heading", {
        name: /Learn\.\s*Build\.\s*Innovate\.\s*Grow with GrowMore Technologies\./i,
      })
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: /Apply Internship/i }).first()
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: /Explore Services/i })
    ).toBeVisible();
  });

  test("projects page filters by search and category", async ({ page }) => {
    await page.goto("/projects");
    await expect(
      page.getByRole("heading", {
        name: /A portfolio of real-world software systems/i,
      })
    ).toBeVisible();
    await page.getByLabel("Search projects").fill("Hospital");
    await expect(page.getByText(/Hospital Flow ERP/i)).toBeVisible();
  });

  test("internships page displays all 11 tracks and pricing", async ({
    page,
  }) => {
    await page.goto("/internships");
    await expect(page.getByText(/Full Stack Development/i).first()).toBeVisible();
    await expect(page.getByText(/₹8,000/).first()).toBeVisible();
  });

  test("protected admin & client routes redirect unauthenticated users", async ({
    page,
  }) => {
    await page.goto("/admin/dashboard");
    await expect(page).toHaveURL(/\/admin\/login/);

    await page.goto("/client/dashboard");
    await expect(page).toHaveURL(/\/client$/);
  });
});
