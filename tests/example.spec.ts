import { test, expect } from "@playwright/test"

test("homepage loads and displays OneDS content", async ({ page }) => {
  await page.goto("/")

  // Check if OneDS Starter Template heading is visible
  await expect(
    page.getByRole("heading", { name: /oneds starter template/i })
  ).toBeVisible()

  // Check if description text is visible
  await expect(
    page.getByText(/start building with 54\+ production-ready components/i)
  ).toBeVisible()
})

test("buttons are interactive", async ({ page }) => {
  await page.goto("/")

  // Check Documentation button exists
  const docButton = page.getByRole("button", { name: /documentation/i })
  await expect(docButton).toBeVisible()

  // Check Get Started button exists and is clickable
  const startButton = page.getByRole("button", { name: /get started/i })
  await expect(startButton).toBeVisible()

  // Click Get Started button and verify alert would be triggered
  // Note: We can't easily test the alert in E2E without mocking,
  // but we can verify the button is clickable
  await startButton.click()
})
