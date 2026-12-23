import { test, expect, useSignedIn } from '../../fixtures';
import { api, places } from '../../../test-data/app';
import { mockApi } from '../../../utils/mocks';

test.describe('Route planning', () => {
  useSignedIn();

  test('TC-08 valid origin and destination return route options @high', async ({ plannedRoute }) => {
    await expect(plannedRoute.results).toBeVisible();
  });

  test('TC-09 eco-friendly preference can be selected and searched @high', async ({ planner }) => {
    await planner.goto();
    await planner.preference(/eco|green|clean/i).check();
    await planner.plan(places.origin, places.destination);
    await expect(planner.preference(/eco|green|clean/i)).toBeChecked();
    await expect(planner.routes.first()).toContainText(/eco|green|clean/i);
  });

  test('TC-10 switching to fastest replaces the eco selection @medium', async ({ plannedRoute }) => {
    await plannedRoute.preference(/eco|green|clean/i).check();
    await plannedRoute.preference(/fast/i).check();
    await expect(plannedRoute.preference(/fast/i)).toBeChecked();
    await expect(plannedRoute.preference(/eco|green|clean/i)).not.toBeChecked();
  });

  test('TC-11 walking mode returns walking results @medium', async ({ planner }) => {
    await planner.goto();
    await planner.mode(/walk/i).check();
    await planner.plan(places.origin, places.destination);
    await expect(planner.results).toContainText(/walk/i);
  });

  test('TC-12 cycling mode returns cycling results @medium', async ({ planner }) => {
    await planner.goto();
    await planner.mode(/cycl|bik/i).check();
    await planner.plan(places.origin, places.destination);
    await expect(planner.results).toContainText(/cycl|bik/i);
  });

  test('TC-13 empty locations show validation and no results @high', async ({ planner }) => {
    await planner.goto();
    await planner.search.click();
    await expect(planner.alert).toBeVisible();
    await expect(planner.routes).toHaveCount(0);
  });

  test('TC-14 missing destination shows validation @medium', async ({ planner }) => {
    await planner.goto();
    await planner.origin.fill(places.origin);
    await planner.search.click();
    await expect(planner.alert).toContainText(/destination/i);
  });

  test('TC-15 unknown location shows an error @high', async ({ planner }) => {
    await planner.goto();
    await planner.plan(places.nonsense, places.destination);
    await expect(planner.alert.or(planner.empty)).toBeVisible();
  });

  test('TC-16 unreachable destination shows a no-route state @medium', async ({ planner }) => {
    await planner.goto();
    await planner.plan(places.origin, places.overseas);
    await expect(planner.alert.or(planner.empty)).toBeVisible();
  });

  test('TC-17 route API 500 shows an error, not results @high', async ({ page, planner }) => {
    const calls = await mockApi(page, api.routes, 500, { message: 'Server error' });
    await planner.goto();
    await planner.plan(places.origin, places.destination);
    await expect(planner.alert).toBeVisible();
    await expect(planner.routes).toHaveCount(0);
    expect(calls.count).toBeGreaterThan(0);
  });

  test('TC-18 empty route response shows the fallback message @medium', async ({ page, planner }) => {
    const calls = await mockApi(page, api.routes, 200, { routes: [] });
    await planner.goto();
    await planner.plan(places.origin, places.destination);
    await expect(planner.empty).toBeVisible();
    expect(calls.count).toBeGreaterThan(0);
  });
});
