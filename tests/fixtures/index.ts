import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../../pages/login.page';
import { Sidebar } from '../../pages/sidebar.component';
import { WasteDataPage } from '../../pages/waste-data.page';
import { RoutePlanningPage } from '../../pages/route-planning.page';
import { AUTH_FILE, credentials } from '../../utils/env';

type Fixtures = {
  loginPage: LoginPage;
  sidebar: Sidebar;
  wasteData: WasteDataPage;
  routePlanning: RoutePlanningPage;
};

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  sidebar: async ({ page }, use) => use(new Sidebar(page)),
  wasteData: async ({ page }, use) => use(new WasteDataPage(page)),
  routePlanning: async ({ page }, use) => use(new RoutePlanningPage(page)),
});

export function useSignedIn() {
  test.skip(() => !credentials.present, 'Set TEST_USERNAME and TEST_PASSWORD in .env.test');
  test.use({ storageState: async ({}, use) => use(credentials.present ? AUTH_FILE : undefined) });
}

export { expect, credentials };
