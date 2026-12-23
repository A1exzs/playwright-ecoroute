export const AUTH_FILE = 'playwright/.auth/user.json';

// Read lazily: dotenv loads after this module is imported.
export const credentials = {
  get username() { return process.env.TEST_USERNAME ?? ''; },
  get password() { return process.env.TEST_PASSWORD ?? ''; },
  get present() { return Boolean(this.username && this.password); },
};