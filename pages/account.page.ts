import type { Page } from '@playwright/test';

export class AccountPage {
  constructor(readonly page: Page) {}
  get name() { return this.page.getByLabel(/(full |display )?name/i); }
  get saveChanges() { return this.page.getByRole('button', { name: /save|update/i }); }
  get historyHeading() { return this.page.getByRole('heading', { name: /history|past trips|saved routes|journeys/i }); }
  get emptyHistory() { return this.page.getByText(/no (saved )?(trips|routes|journeys)/i); }
  get alert() { return this.page.getByRole('alert'); }
}
