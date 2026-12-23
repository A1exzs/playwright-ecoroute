import type { Page } from '@playwright/test';

/** Fails /api/ data requests with a 500, but lets the sign-in and status checks through. */
export async function failDataRequests(page: Page) {
  const calls = { count: 0 };
  await page.route('**/api/**', async (route) => {
    const path = new URL(route.request().url()).pathname;
    if (/onboarding\/status|auth|login|session|token/i.test(path)) return route.fallback();
    calls.count++;
    await route.fulfill({ status: 500, json: { message: 'Server error' } });
  });
  return calls;
}
