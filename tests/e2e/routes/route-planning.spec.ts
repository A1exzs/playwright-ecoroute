import { test, expect, useSignedIn } from '../../fixtures';

test.describe('Route planning', () => {
  useSignedIn();

  test('TC-31 sidebar opens Route Planning @high', async ({ page, sidebar }) => {
    await page.goto('/dashboard');
    await sidebar.item('Route Planning').click();
    await expect(page).toHaveURL(/\/route-planning$/);
  });

  test('TC-32 four operation metrics are shown @medium', async ({ page, routePlanning }) => {
    await routePlanning.goto();
    for (const metric of [/active routes/i, /vehicles deployed/i, /total distance/i, /collection window/i]) {
      await expect(page.getByText(metric).first()).toBeVisible();
    }
  });

  test('TC-33 operation controls are offered @high', async ({ routePlanning }) => {
    await routePlanning.goto();
    for (const name of ['View Areas', 'View Trucks', 'Start Operation', 'View All Routes']) {
      await expect(routePlanning.button(name)).toBeVisible();
    }
  });

  test('TC-34 collection report is disabled before an operation @high', async ({ routePlanning }) => {
    await routePlanning.goto();
    await expect(routePlanning.button('Collection Report')).toBeDisabled();
  });

  test('TC-35 map legend explains the markers @low', async ({ page, routePlanning }) => {
    await routePlanning.goto();
    await expect(page.getByText('Route Legend')).toBeVisible();
    await expect(page.getByText('Collection Stop')).toBeVisible();
  });

  test('TC-36 unmatched route search shows no routes @medium', async ({ routePlanning }) => {
    await routePlanning.goto();
    await routePlanning.search.fill('zzqxv-no-route');
    await expect(routePlanning.search).toHaveValue('zzqxv-no-route');
    await expect(routePlanning.noRoutes).toBeVisible();
  });

});


