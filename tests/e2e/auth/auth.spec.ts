import { test, expect, credentials } from '../../fixtures';
import { paths } from '../../../test-data/app';

test.describe('Login page', () => {
  test.beforeEach(async ({ loginPage }) => loginPage.goto());

  test('TC-01 valid login opens the dashboard @high', async ({ page, loginPage }) => {
    test.skip(!credentials.present, 'No test account configured');
    await loginPage.login(credentials.username, credentials.password);
    await expect(page).toHaveURL(/\/dashboard$/);
  });

  test('TC-02 unknown account is refused @high', async ({ page, loginPage }) => {
    const reply = page.waitForResponse((r) => r.request().method() === 'POST');
    await loginPage.login(`no-such-user-${Date.now()}`, 'Wrong-password-123');
    await reply;
    await expect(loginPage.submit).toBeEnabled();
    await expect(page).toHaveURL(/\/login$/);
  });

  test('TC-03 empty form stays on the login page @medium', async ({ page, loginPage }) => {
    await loginPage.submit.click();
    await expect(loginPage.heading).toBeVisible();
    await expect(page).toHaveURL(/\/login$/);
  });

  test('TC-04 password is masked @medium', async ({ loginPage }) => {
    await expect(loginPage.password).toHaveAttribute('type', 'password');
  });

  test('TC-05 remember me can be ticked @low', async ({ loginPage }) => {
    await loginPage.page.getByText('Remember me').click();
    await expect(loginPage.remember).toBeChecked();
  });

  test('TC-06 sign up link leaves the login page @medium', async ({ page, loginPage }) => {
    await loginPage.signUp.click();
    await expect(page).not.toHaveURL(/\/login$/);
  });

  test('TC-07 forgot password link leaves the login page @medium', async ({ page, loginPage }) => {
    await loginPage.forgot.click();
    await expect(page).not.toHaveURL(/\/login$/);
  });

  test('TC-08 logout returns to login and protects the dashboard @high', async ({ page, loginPage, sidebar }) => {
    test.skip(!credentials.present, 'No test account configured');
    // Own login, so the shared session is not ended.
    await loginPage.login(credentials.username, credentials.password);
    await expect(page).toHaveURL(/\/dashboard$/);
    await sidebar.item('Logout').click();
    await expect(loginPage.heading).toBeVisible();
    await page.goto(paths.dashboard);
    await expect(page).toHaveURL(/\/login$/);
  });
});

for (const [id, path] of [['TC-09', paths.dashboard], ['TC-10', paths.wasteData], ['TC-11', paths.routePlanning]]) {
  test(`${id} signed-out visit to ${path} redirects to login @high`, async ({ page }) => {
    await page.goto(path);
    await expect(page).toHaveURL(/\/login$/);
  });
}
