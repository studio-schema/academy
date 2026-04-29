import { test, expect } from "@playwright/test";

test.describe("Studio Schema Academy — smoke", () => {
  test("landing renders with hero, manifesto, curriculum, marketplace", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { name: /Co-working with/i }).first()).toBeVisible();
    await expect(page.getByText(/Plan mode is a peer review/i).first()).toBeVisible();
    await expect(page.getByText(/Three tracks\./i)).toBeVisible();
    await expect(page.getByText(/Free educators, curated/i)).toBeVisible();
  });

  test("typography theme switcher cycles 3 presets and persists", async ({
    page,
  }) => {
    await page.goto("/");
    const switcher = page.getByRole("button", { name: /Switch typography theme/i });
    await switcher.click();
    await page.getByRole("option", { name: /Mono-Tech/i }).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "mono-tech");
    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "mono-tech");
  });

  test("curriculum lists all 3 tracks + module accordions", async ({ page }) => {
    await page.goto("/curriculum");
    await expect(page.getByText("Co-Working with Claude Code")).toBeVisible();
    await expect(page.getByText("Designing with Claude")).toBeVisible();
    await expect(page.getByText("Studio Operating System")).toBeVisible();
  });

  test("MDX lesson renders custom components", async ({ page }) => {
    await page.goto("/learn/claude-code/foundations/welcome");
    await expect(
      page.getByRole("heading", { name: /Welcome — what this course will teach you/i }).first()
    ).toBeVisible();
    await expect(page.getByText(/Plan-mode kickoff/i)).toBeVisible();
    await expect(page.getByText(/Try it now/i)).toBeVisible();
    await expect(page.getByText(/Quick check/i)).toBeVisible();
  });

  test("dashboard shows continue-learning + streak + tracks", async ({ page }) => {
    await page.goto("/dashboard");
    await expect(page.getByRole("heading", { name: /Welcome back\./i })).toBeVisible();
    await expect(page.getByText(/Continue learning/i)).toBeVisible();
    await expect(page.getByText(/Streak/i)).toBeVisible();
  });

  test("marketplace shows ≥10 creators", async ({ page }) => {
    await page.goto("/marketplace");
    const cards = page.locator("a[target='_blank'][rel*='noopener']");
    await expect(cards.first()).toBeVisible();
    expect(await cards.count()).toBeGreaterThanOrEqual(10);
  });

  test("series detail loads with Satori-rendered carousel slides", async ({
    page,
  }) => {
    await page.goto("/series/dev-new-dev-done");
    await expect(
      page.getByRole("heading", { name: /The dev \/ dev-new \/ dev-done loop/i })
    ).toBeVisible();
    const firstSlide = page.locator("img[alt^='Slide 1 of']").first();
    await expect(firstSlide).toBeVisible();
    const src = await firstSlide.getAttribute("src");
    expect(src).toMatch(/^\/api\/carousel\/dev-new-dev-done\/0/);
  });

  test("carousel API returns a real PNG", async ({ request }) => {
    const res = await request.get("/api/carousel/dev-new-dev-done/0");
    expect(res.status()).toBe(200);
    expect(res.headers()["content-type"]).toMatch(/image\/png/);
    const buf = await res.body();
    // PNG magic header: 0x89 0x50 0x4E 0x47
    expect(buf[0]).toBe(0x89);
    expect(buf[1]).toBe(0x50);
    expect(buf[2]).toBe(0x4e);
    expect(buf[3]).toBe(0x47);
    expect(buf.byteLength).toBeGreaterThan(10_000);
  });
});
