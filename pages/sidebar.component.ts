import type { Page } from '@playwright/test';

export class Sidebar {
  constructor(readonly page: Page) {}
  item(name: string) { return this.page.getByText(name, { exact: true }).filter({ visible: true }).first(); }
}
