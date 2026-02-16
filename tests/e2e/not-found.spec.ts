import { test, expect } from '@playwright/test'

test.describe('404 - Not Found Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/this-page-does-not-exist')
  })

  test('should display 404 heading', async ({ page }) => {
    await expect(
      page.getByRole('heading', { name: '404 - Page Not Found' })
    ).toBeVisible()
  })

  test('should show descriptive message', async ({ page }) => {
    await expect(
      page.getByText('The page you are looking for does not exist.')
    ).toBeVisible()
  })

  test('should have a "Go Home" link', async ({ page }) => {
    await expect(page.getByRole('link', { name: 'Go Home' })).toBeVisible()
  })

  test('should navigate to home page when "Go Home" is clicked', async ({
    page,
  }) => {
    await page.getByRole('link', { name: 'Go Home' }).click()
    await expect(page).toHaveURL('/')
  })
})
