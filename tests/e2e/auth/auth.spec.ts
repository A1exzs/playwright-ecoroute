import { test, expect, credentials } from '../../fixtures';
import { paths } from '../../../test-data/app';

test.describe('Authentication', () => {
  test.beforeEach(async ({ loginPage }) => loginPage.goto());

  test('TC-01 valid login leaves the login page @high', async ({ page, loginPage }) => {
    test.skip(!credentials.present, 'No test account configured');
    await loginPage.login(credentials.email, credentials.password);
    await expect(page).not.toHaveURL(/\/login/);
    await expect(loginPage.logout).toBeVisible();
  });

  test('TC-02 wrong password shows an error and stays on login @high', async ({ page, loginPage }) => {
    await loginPage.login('nobody@example.com', 'Wrong-password-123');
    await expect(loginPage.error).toBeVisible();
    await expect(page).toHaveURL(/\/login/);
  });

  test('TC-03 empty form is not accepted @medium', async ({ page, loginPage }) => {
    await loginPage.submit.click();
    await expect(loginPage.email).toHaveJSProperty('validity.valid', false);
    await expect(page).toHaveURL(/\/login/);
  });

  test('TC-04 malformed email is flagged as invalid @medium', async ({ page, loginPage }) => {
    await loginPage.login('not-an-email', 'Some-password-123');
    await expect(loginPage.email).toHaveJSProperty('validity.valid', false);
    await expect(page).toHaveURL(/\/login/);
  });

  test('TC-05 logout ends the session and protects the planner @high', async ({ page, loginPage }) => {
    test.skip(!credentials.present, 'No test account configured');
    // Own login, so logging out does not break the shared session used by other tests.
    await loginPage.login(credentials.email, credentials.password);
    await loginPage.logout.click();
    await expect(loginPage.submit).toBeVisible();
    await page.goto(paths.planner);
    await expect(page).toHaveURL(/\/login/);
  });
});

for (const [id, label, path] of [['TC-06', 'planner', paths.planner], ['TC-07', 'profile', paths.profile]]) {
  test(`${id} signed-out visit to ${label} redirects to login @high`, async ({ page }) => {
    await page.goto(path);
    await expect(page).toHaveURL(/\/login/);
  });
}
