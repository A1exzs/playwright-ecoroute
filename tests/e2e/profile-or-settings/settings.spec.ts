import { test, expect, useSignedIn, credentials } from '../../fixtures';
import { paths } from '../../../test-data/app';

// These tests never click Delete Account or save any change.
test.describe('Settings', () => {
  useSignedIn();
  test.beforeEach(async ({ page, sidebar }) => {
    await page.goto(paths.dashboard);
    await sidebar.item('Settings').click();
    await expect(page.getByRole('heading', { name: /account information/i }).first()).toBeVisible();
  });

  test('TC-38 account details show the signed-in username @high', async ({ page }) => {
    await expect(page.getByText(credentials.username, { exact: true }).first()).toBeVisible();
  });

  test('TC-39 profile and password actions are offered @medium', async ({ page }) => {
    await expect(page.getByRole('button', { name: 'Edit profile' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Change Password' })).toBeVisible();
  });

  test('TC-40 data preferences section is listed @low', async ({ page }) => {
    await expect(page.getByText('Data Preferences')).toBeVisible();
  });

  test('TC-41 upcoming sections are marked Soon @low', async ({ page }) => {
    await expect(page.getByText(/Notifications\s*\(Soon\)/)).toBeVisible();
    await expect(page.getByText(/System\s*\(Soon\)/)).toBeVisible();
  });

  for (const [id, label, size] of [
    ['TC-42', 'mobile', { width: 390, height: 844 }],
    ['TC-43', 'desktop', { width: 1440, height: 900 }],
  ] as const) {
    test(`${id} account details are visible on ${label} @medium`, async ({ page }) => {
      await page.setViewportSize(size);
      await expect(page.getByRole('heading', { name: /account information/i }).first()).toBeVisible();
      await expect.poll(() => page.evaluate(() =>
        document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
    });
  }
});



