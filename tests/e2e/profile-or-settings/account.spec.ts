import { test, expect, useSignedIn } from '../../fixtures';
import { api, paths } from '../../../test-data/app';
import { mockApi } from '../../../utils/mocks';

test.describe('Account, history, errors and responsive', () => {
  useSignedIn();

  test('TC-26 profile page shows the current name @medium', async ({ page, account }) => {
    await page.goto(paths.profile);
    await expect(account.name).not.toHaveValue('');
  });

  test('TC-27 saving the profile sends the new name @medium', async ({ page, account }) => {
    await page.goto(paths.profile);
    await expect(account.name).not.toHaveValue('');
    // Fake the write so the real profile never changes.
    await page.route(api.profile, (route) =>
      ['PUT', 'PATCH', 'POST'].includes(route.request().method())
        ? route.fulfill({ status: 200, json: {} }) : route.fallback());
    await account.name.fill('QA Test Name');
    const request = page.waitForRequest((r) => api.profile.test(r.url()) && r.method() !== 'GET');
    await account.saveChanges.click();
    expect((await request).postData()).toContain('QA Test Name');
  });

  test('TC-28 history page opens with its heading @medium', async ({ page, account }) => {
    await page.goto(paths.history);
    await expect(account.historyHeading).toBeVisible();
  });

  test('TC-29 empty history shows an empty state @low', async ({ page, account }) => {
    const calls = await mockApi(page, api.history, 200, []);
    await page.goto(paths.history);
    await expect(account.emptyHistory).toBeVisible();
    expect(calls.count).toBeGreaterThan(0);
  });

  test('TC-30 history API 500 shows an error @high', async ({ page, account }) => {
    const calls = await mockApi(page, api.history, 500, { message: 'Server error' });
    await page.goto(paths.history);
    await expect(account.alert).toBeVisible();
    expect(calls.count).toBeGreaterThan(0);
  });

  for (const [id, label, size] of [
    ['TC-31', 'mobile', { width: 390, height: 844 }],
    ['TC-32', 'desktop', { width: 1440, height: 900 }],
  ] as const) {
    test(`${id} planner is usable without sideways scrolling on ${label} @medium`, async ({ page, planner }) => {
      await page.setViewportSize(size);
      await planner.goto();
      await expect(planner.origin).toBeInViewport();
      await expect(planner.search).toBeVisible();
      await expect.poll(() => page.evaluate(() =>
        document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
    });
  }
});
