import type { Page } from '@playwright/test';

/** Mocks matching requests and counts hits, so a test can prove the mock was used. */
export async function mockApi(page: Page, url: string | RegExp, status: number, body: unknown) {
  const calls = { count: 0 };
  await page.route(url, async (route) => {
    if (!['fetch', 'xhr'].includes(route.request().resourceType())) return route.fallback();
    calls.count++;
    await route.fulfill({ status, json: body });
  });
  return calls;
}
