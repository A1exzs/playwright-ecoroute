import { test, expect, useSignedIn } from '../../fixtures';

test.describe('Dashboard', () => {
  useSignedIn();
  test.beforeEach(async ({ page }) => page.goto('/dashboard'));

  test('TC-12 signed-in user can open the dashboard @high', async ({ page }) => {
    await expect(page).toHaveURL(/\/dashboard$/);
    await expect(page.getByRole('heading', { name: 'Dashboard', exact: true })).toBeVisible();
  });

  test('TC-13 overview names Barangay Talamban @low', async ({ page }) => {
    await expect(page.getByText(/operations in Barangay Talamban/)).toBeVisible();
  });

  for (const [id, card] of [['TC-14', 'Waste'], ['TC-15', 'Prediction'], ['TC-16', 'Routes'], ['TC-17', 'Vehicles']]) {
    test(`${id} Previous ${card} card is shown @medium`, async ({ page }) => {
      await expect(page.getByText(`Previous ${card}`, { exact: true })).toBeVisible();
    });
  }

  test('TC-18 waste collection history chart is titled @medium', async ({ page }) => {
    await expect(page.getByText('Waste Collection History')).toBeVisible();
  });

  // Needs a test account with no uploaded waste data.
  test('TC-19 new account is told to upload data for an AI insight @medium', async ({ page }) => {
    await expect(page.getByText(/No prediction available yet/)).toBeVisible();
  });

  test('TC-20 collection map section is shown @medium', async ({ page }) => {
    await expect(page.getByText('Collection Map')).toBeVisible();
  });

  test('TC-21 sidebar shows the available modules @high', async ({ page }) => {
    for (const item of ['Waste Data', 'Route Planning', 'Settings', 'Logout']) {
      await expect(page.getByText(item, { exact: true }).filter({ visible: true }).first()).toBeVisible();
    }
  });

  test('TC-22 upcoming modules are marked Soon @low', async ({ page }) => {
    await expect(page.getByText(/Monitoring\s*\(Soon\)/)).toBeVisible();
    await expect(page.getByText(/Reports\s*\(Soon\)/)).toBeVisible();
  });

  test('TC-23 session survives a page reload @high', async ({ page }) => {
    await expect(page.getByText('Waste Collection History')).toBeVisible();
    await page.reload();
    await expect(page.getByText('Waste Collection History')).toBeVisible();
    await expect(page).toHaveURL(/\/dashboard$/);
  });
});
