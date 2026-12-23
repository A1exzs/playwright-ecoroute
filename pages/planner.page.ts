import type { Page } from '@playwright/test';
import { paths } from '../test-data/app';

export class PlannerPage {
  constructor(readonly page: Page) {}
  get origin() { return this.page.getByLabel(/origin|from|start/i); }
  get destination() { return this.page.getByLabel(/destination|^to$/i); }
  get search() { return this.page.getByRole('button', { name: /find|search|plan|compare/i }); }
  get results() { return this.page.getByRole('region', { name: /route (options|results)/i }); }
  get routes() { return this.results.getByRole('listitem'); }
  get summary() { return this.page.getByRole('region', { name: /summary|trip details|route details/i }); }
  get alert() { return this.page.getByRole('alert'); }
  get empty() { return this.page.getByText(/no routes? (found|available)/i); }
  get save() { return this.page.getByRole('button', { name: /save (route|trip|journey)/i }); }
  preference(name: RegExp) { return this.page.getByRole('radio', { name }); }
  mode(name: RegExp) { return this.page.getByRole('radio', { name }); }

  async goto() { await this.page.goto(paths.planner); }
  async plan(from: string, to: string) {
    await this.origin.fill(from);
    await this.destination.fill(to);
    await this.search.click();
  }
}
