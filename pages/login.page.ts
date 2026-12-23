import type { Page } from '@playwright/test';
import { paths } from '../test-data/app';

export class LoginPage {
  constructor(readonly page: Page) {}
  get email() { return this.page.getByLabel(/email/i); }
  get password() { return this.page.getByLabel('Password', { exact: true }); }
  get submit() { return this.page.getByRole('button', { name: /^(log ?in|sign ?in)$/i }); }
  get error() { return this.page.getByRole('alert'); }
  get logout() { return this.page.getByRole('button', { name: /log ?out|sign ?out/i }); }

  async goto() { await this.page.goto(paths.login); }
  async login(email: string, password: string) {
    await this.email.fill(email);
    await this.password.fill(password);
    await this.submit.click();
  }
}
