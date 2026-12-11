import { test, expect } from '@playwright/test';

const BASE_URL = process.env.BASE_URL ?? 'https://gametapehq.com';
const PATH = '/headstart-thank-you';

test.beforeEach(async ({ page }) => {
  await page.goto(BASE_URL + PATH);
  await page.waitForLoadState('networkidle');
});

test('header is unchanged', async ({ page }) => {
  await expect(page.getByText(/your headstart begins now/i)).toBeVisible();
});

test('Step 1 tells users to check their email, no on-page course button', async ({ page }) => {
  // The misleading button must be gone from the page body.
  await expect(page.getByRole('button', { name: /open my course/i })).toHaveCount(0);
  await expect(page.getByRole('link', { name: /open my course/i })).toHaveCount(0);
  // Step 1 must point users to their email.
  await expect(page.getByText(/check your email/i)).toBeVisible();
});

test('the "Get your guides" step is removed', async ({ page }) => {
  await expect(page.getByText(/get your guides/i)).toHaveCount(0);
  await expect(page.getByText(/30-day first sale challenge/i)).toHaveCount(0);
});

test('exactly two numbered steps', async ({ page }) => {
  // Each step card in ghl-thank-you.html carries data-step="1" / "2".
  const steps = page.locator('[data-step]');
  await expect(steps).toHaveCount(2);
});

test('Step 2 is Join the Rickey Army with a working channel button', async ({ page }) => {
  await expect(page.getByText(/join the rickey army/i)).toBeVisible();
  const joinBtn = page.getByRole('link', { name: /join the channel/i });
  await expect(joinBtn).toBeVisible();
  await expect(joinBtn).toHaveAttribute('href', /.+/); // must link somewhere real
});

test('help text and support email are visible and tappable', async ({ page }) => {
  await expect(page.getByText(/didn.?t get the email|having issues/i)).toBeVisible();
  const supportLink = page.locator('a[href^="mailto:"]');
  await expect(supportLink).toBeVisible();
  await expect(supportLink).toHaveAttribute('href', /^mailto:.+@.+/);
});

test('the "stopped waiting" card is removed', async ({ page }) => {
  await expect(page.getByText(/most people never make a sale/i)).toHaveCount(0);
  await expect(page.getByText(/see you in day 1/i)).toHaveCount(0);
});
