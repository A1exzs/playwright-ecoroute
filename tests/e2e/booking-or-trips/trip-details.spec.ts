import { test, expect, useSignedIn } from '../../fixtures';
import { places } from '../../../test-data/app';

test.describe('Trip details and actions', () => {
  useSignedIn();
  test.beforeEach(async ({ plannedRoute }) => {
    await plannedRoute.routes.first().click();
  });

  test('TC-19 selected route shows a summary @high', async ({ planner }) => {
    await expect(planner.summary).toBeVisible();
  });

  test('TC-20 summary shows distance with a unit @high', async ({ planner }) => {
    await expect(planner.summary).toContainText(/\d+(\.\d+)?\s?(km|mi)\b/i);
  });

  test('TC-21 summary shows travel time @high', async ({ planner }) => {
    await expect(planner.summary).toContainText(/\d+\s?(min|h|hr)/i);
  });

  test('TC-22 summary shows an eco or exposure score @high', async ({ planner }) => {
    await expect(planner.summary).toContainText(/(eco|exposure|emission|co2|pm2\.5)\D{0,30}\d/i);
  });

  test('TC-23 searched places remain in the inputs @low', async ({ planner }) => {
    await expect(planner.origin).toHaveValue(new RegExp(places.origin, 'i'));
    await expect(planner.destination).toHaveValue(new RegExp(places.destination, 'i'));
  });

  test('TC-24 route results persist after reload @medium', async ({ page, planner }) => {
    await expect(planner.summary).toBeVisible();
    await page.reload();
    await expect(planner.summary).toBeVisible();
  });

  test('TC-25 saving a route confirms success @medium', async ({ page, planner }) => {
    // The write is faked, so no data is created on the real account.
    await page.route('**/*', (route) =>
      route.request().method() === 'POST' ? route.fulfill({ status: 201, json: {} }) : route.fallback());
    await planner.save.click();
    await expect(page.getByRole('status')).toContainText(/saved/i);
  });
});
