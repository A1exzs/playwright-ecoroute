import type { Page } from '@playwright/test';
import { paths } from '../test-data/app';

export class WasteDataPage {
  constructor(readonly page: Page) {}
  get heading() { return this.page.getByText('Waste Data Analytics').filter({ visible: true }); }
  get search() { return this.page.getByPlaceholder('Search area...'); }
  get noRecords() { return this.page.getByText('No matching waste collection records'); }
  async goto() { await this.page.goto(paths.wasteData); }
}

