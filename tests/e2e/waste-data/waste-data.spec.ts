import { test, expect, useSignedIn } from '../../fixtures';
import { failDataRequests } from '../../../utils/mocks';

test.describe('Waste data', () => {
  useSignedIn();

  test('TC-24 sidebar opens Waste Data @high', async ({ page, sidebar }) => {
    await page.goto('/dashboard');
    await sidebar.item('Waste Data').click();
    await expect(page).toHaveURL(/\/waste-data$/);
  });

  test('TC-25 four summary cards are shown @medium', async ({ page, wasteData }) => {
    await wasteData.goto();
    for (const card of [/total waste collected/i, /average daily waste/i, /highest waste area/i, /collection areas/i]) {
      await expect(page.getByText(card).first()).toBeVisible();
    }
  });

  test('TC-26 import and export actions are offered @medium', async ({ page, wasteData }) => {
    await wasteData.goto();
    await expect(page.getByRole('button', { name: 'Import Data' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Export CSV' })).toBeVisible();
  });

    test('TC-27 default filters cover all areas, types and 30 days @medium', async ({ page, wasteData }) => {
    await wasteData.goto();
    await expect(page.getByText('All Areas').first()).toBeVisible();
    await expect(page.getByText('Last 30 Days').first()).toBeVisible();
    await expect(page.getByRole('combobox').filter({ hasText: 'All waste types' })).toHaveValue('All');
  });

  test('TC-28 area parameters list Talamban areas @medium', async ({ page, wasteData }) => {
    await wasteData.goto();
    await expect(page.getByText('Gaisano Grand Mall Talamban').first()).toBeVisible();
    await expect(page.getByText('Garnetville Subdivision').first()).toBeVisible();
  });

  test('TC-29 unmatched area search shows the empty state @high', async ({ wasteData }) => {
    await wasteData.goto();
    await wasteData.search.fill('zzqxv-no-area');
    await expect(wasteData.search).toHaveValue('zzqxv-no-area');
    await expect(wasteData.noRecords).toBeVisible();
  });

  test('TC-30 page stays usable when data requests fail @high', async ({ page, wasteData }) => {
    const calls = await failDataRequests(page);
    await wasteData.goto();
    await expect(wasteData.heading).toBeVisible();
    await expect.poll(() => calls.count).toBeGreaterThan(0);
  });
});
