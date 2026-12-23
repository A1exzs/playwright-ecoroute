import { test as setup, expect, credentials } from './fixtures';
import { AUTH_FILE } from '../utils/env';

setup('authenticate', async ({ page, loginPage }) => {
  setup.skip(!credentials.present, 'No test account configured');
  await loginPage.goto();
  await loginPage.login(credentials.email, credentials.password);
  await expect(page).not.toHaveURL(/\/login/);
  await page.context().storageState({ path: AUTH_FILE });
});
