import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../../pages/login.page';
import { PlannerPage } from '../../pages/planner.page';
import { AccountPage } from '../../pages/account.page';
import { AUTH_FILE, credentials } from '../../utils/env';
import { places } from '../../test-data/app';

type Fixtures = {
  loginPage: LoginPage;
  planner: PlannerPage;
  account: AccountPage;
  /** A planner that already shows results for the default origin and destination. */
  plannedRoute: PlannerPage;
};

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  planner: async ({ page }, use) => use(new PlannerPage(page)),
  account: async ({ page }, use) => use(new AccountPage(page)),
  plannedRoute: async ({ planner }, use) => {
    await planner.goto();
    await planner.plan(places.origin, places.destination);
    await expect(planner.routes.first()).toBeVisible();
    await use(planner);
  },
});

/** Call at the top of a describe block that needs a signed-in user. */
export function useSignedIn() {
  test.skip(() => !credentials.present, 'Set TEST_USER_EMAIL and TEST_USER_PASSWORD in .env.test');
  // Function form: the file is only read once the setup project has written it.
  test.use({ storageState: async ({}, use) => use(credentials.present ? AUTH_FILE : undefined) });
}

export { expect, credentials };
