import { test, expect } from '@playwright/test'

test.describe('Auth - Login Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login')
  })

  test('should display sign in heading', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Sign in' })).toBeVisible()
  })

  test('should show sign-in method description', async ({ page }) => {
    await expect(
      page.getByText('Choose your preferred sign in method')
    ).toBeVisible()
  })

  test('should display Google OAuth button', async ({ page }) => {
    await expect(
      page.getByRole('button', { name: 'Continue with Google' })
    ).toBeVisible()
  })

  test('should display GitHub OAuth button', async ({ page }) => {
    await expect(
      page.getByRole('button', { name: 'Continue with GitHub' })
    ).toBeVisible()
  })

  test('should have two sign-in forms', async ({ page }) => {
    const forms = page.locator('form')
    await expect(forms).toHaveCount(2)
  })
})

test.describe('Auth - Protected Route Redirect', () => {
  test('should redirect unauthenticated user from /dashboard to /login', async ({
    page,
  }) => {
    await page.goto('/dashboard')
    await page.waitForURL('/login')
    await expect(page).toHaveURL('/login')
  })
})

test.describe('Auth - Page Metadata', () => {
  test('should have a page title on the login page', async ({ page }) => {
    await page.goto('/login')
    const title = await page.title()
    expect(title).toBeTruthy()
  })
})
