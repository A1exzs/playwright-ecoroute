import type { Page } from '@playwright/test';
import { paths } from '../test-data/app';

export class RoutePlanningPage {
  constructor(readonly page: Page) {}
  get subtitle() { return this.page.getByText(/Generate and optimize garbage collection routes/); }
  get search() { return this.page.getByPlaceholder('Search route or area...'); }
  get noRoutes() { return this.page.getByText('No routes found.'); }
  button(name: string) { return this.page.getByRole('button', { name }); }
  async goto() { await this.page.goto(paths.routePlanning); }
}
