export const AUTH_FILE = 'playwright/.auth/user.json';

// Read lazily: dotenv loads after this module is imported.
export const credentials = {
  get email() { return process.env.TEST_USER_EMAIL ?? ''; },
  get password() { return process.env.TEST_USER_PASSWORD ?? ''; },
  get present() { return Boolean(this.email && this.password); },
};
