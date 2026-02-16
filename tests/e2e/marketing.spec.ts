import { test, expect } from '@playwright/test'

test.describe('Marketing - Landing Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('should display LearnSaaS branding in header', async ({ page }) => {
    await expect(page.getByRole('link', { name: 'LearnSaaS' })).toBeVisible()
  })

  test('should show hero heading', async ({ page }) => {
    await expect(
      page.getByRole('heading', {
        name: /The Complete SaaS Framework for Modern Teams/,
      })
    ).toBeVisible()
  })

  test('should have CTA buttons in hero section', async ({ page }) => {
    await expect(
      page.getByRole('link', { name: 'Get Started Free' })
    ).toBeVisible()
    await expect(page.getByRole('link', { name: 'View Pricing' })).toBeVisible()
  })

  test('should show features section', async ({ page }) => {
    await expect(
      page.getByRole('heading', { name: 'Everything You Need' })
    ).toBeVisible()
  })

  test('should show "Ready to Get Started?" CTA section', async ({ page }) => {
    await expect(
      page.getByRole('heading', { name: 'Ready to Get Started?' })
    ).toBeVisible()
    await expect(
      page.getByRole('link', { name: 'Start Building' })
    ).toBeVisible()
  })

  test('should display footer with copyright', async ({ page }) => {
    await expect(page.locator('footer')).toBeVisible()
    await expect(page.locator('footer')).toContainText('LearnSaaS')
    await expect(page.locator('footer')).toContainText('All rights reserved')
  })
})

test.describe('Marketing - Navigation', () => {
  test('should navigate to pricing page via nav link', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('link', { name: 'Pricing' }).first().click()
    await expect(page).toHaveURL('/pricing')
    await expect(
      page.getByRole('heading', { name: 'Simple, Transparent Pricing' })
    ).toBeVisible()
  })

  test('should navigate to login page via Sign In button', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('link', { name: 'Sign In' }).click()
    await expect(page).toHaveURL('/login')
  })

  test('should navigate to login page via Get Started Free CTA', async ({
    page,
  }) => {
    await page.goto('/')
    await page.getByRole('link', { name: 'Get Started Free' }).click()
    await expect(page).toHaveURL('/login')
  })
})

test.describe('Marketing - Pricing Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/pricing')
  })

  test('should display pricing page heading', async ({ page }) => {
    await expect(
      page.getByRole('heading', { name: 'Simple, Transparent Pricing' })
    ).toBeVisible()
  })

  test('should show Free plan card', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Free' })).toBeVisible()
  })

  test('should show Pro plan card', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Pro' })).toBeVisible()
  })

  test('should show Enterprise plan card', async ({ page }) => {
    await expect(
      page.getByRole('heading', { name: 'Enterprise' })
    ).toBeVisible()
  })

  test('should show "Most Popular" badge on Pro plan', async ({ page }) => {
    await expect(page.getByText('Most Popular')).toBeVisible()
  })

  test('should have monthly/yearly toggle buttons', async ({ page }) => {
    await expect(page.getByRole('button', { name: 'Monthly' })).toBeVisible()
    await expect(page.getByRole('button', { name: /Yearly/ })).toBeVisible()
  })

  test('should toggle to yearly pricing and show annual billing text', async ({
    page,
  }) => {
    await page.getByRole('button', { name: /Yearly/ }).click()
    await expect(page.getByText('billed annually')).toBeVisible()
  })

  test('should display footer on pricing page', async ({ page }) => {
    await expect(page.locator('footer')).toBeVisible()
  })
})
