import type { Page } from '@playwright/test';
import { paths } from '../test-data/app';

export class LoginPage {
  constructor(readonly page: Page) {}
  // The CSS fallbacks cover labels that are not linked to their inputs.
  get username() { return this.page.getByLabel('Username').or(this.page.locator('input[type="text"]')); }
  get password() { return this.page.getByLabel('Password', { exact: true }).or(this.page.locator('input[type="password"]')); }
  get remember() { return this.page.getByRole('checkbox'); }
  get submit() { return this.page.getByRole('button', { name: 'Log In' }); }
  get signUp() { return this.page.getByText('Sign up', { exact: true }); }
  get forgot() { return this.page.getByText('Forgot password?'); }
  get heading() { return this.page.getByText('Welcome Back'); }

  async goto() { await this.page.goto(paths.login); }
  async login(username: string, password: string) {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.submit.click();
  }
}
