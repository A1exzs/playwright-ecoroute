# EcoRoute Playwright suite

**Status:** 42 test cases, run against ecorouteai.com on December 23, 2026. Requires a test account with no waste data or routes. Route Planning is not covered for failed data requests.

## Setup
    npm install
    npx playwright install chromium
    cp .env.example .env.test   # add a test account
    npm test
    npm run report

Without a test account, signed-in tests are skipped.

## First run checklist
1. Put TEST_USERNAME and TEST_PASSWORD in `.env.test`. Use a test account with no waste data or routes.
2. Correct any failing locators in `pages/`.
3. Run one folder at a time: `npx playwright test e2e/auth`.
4. Remove or replace any test for a feature the site does not have. If the site is wrong rather than the test, report a bug.

## Test case matrix
| ID | Title | Module | Priority | Spec file |
|---|---|---|---|---|
| TC-01 | valid login opens the dashboard | Authentication & Session | High | `tests/e2e/auth/auth.spec.ts` |
| TC-02 | unknown account is refused | Authentication & Session | High | `tests/e2e/auth/auth.spec.ts` |
| TC-03 | empty form stays on the login page | Authentication & Session | Medium | `tests/e2e/auth/auth.spec.ts` |
| TC-04 | password is masked | Authentication & Session | Medium | `tests/e2e/auth/auth.spec.ts` |
| TC-05 | remember me can be ticked | Authentication & Session | Low | `tests/e2e/auth/auth.spec.ts` |
| TC-06 | sign up link leaves the login page | Authentication & Session | Medium | `tests/e2e/auth/auth.spec.ts` |
| TC-07 | forgot password link leaves the login page | Authentication & Session | Medium | `tests/e2e/auth/auth.spec.ts` |
| TC-08 | logout returns to login and protects the dashboard | Authentication & Session | High | `tests/e2e/auth/auth.spec.ts` |
| TC-09 | signed-out visit to /dashboard redirects to login | Authentication & Session | High | `tests/e2e/auth/auth.spec.ts` |
| TC-10 | signed-out visit to /waste-data redirects to login | Authentication & Session | High | `tests/e2e/auth/auth.spec.ts` |
| TC-11 | signed-out visit to /route-planning redirects to login | Authentication & Session | High | `tests/e2e/auth/auth.spec.ts` |
| TC-12 | signed-in user can open the dashboard | Dashboard | High | `tests/e2e/dashboard/dashboard.spec.ts` |
| TC-13 | overview names Barangay Talamban | Dashboard | Low | `tests/e2e/dashboard/dashboard.spec.ts` |
| TC-14 | Previous Waste card is shown | Dashboard | Medium | `tests/e2e/dashboard/dashboard.spec.ts` |
| TC-15 | Previous Prediction card is shown | Dashboard | Medium | `tests/e2e/dashboard/dashboard.spec.ts` |
| TC-16 | Previous Routes card is shown | Dashboard | Medium | `tests/e2e/dashboard/dashboard.spec.ts` |
| TC-17 | Previous Vehicles card is shown | Dashboard | Medium | `tests/e2e/dashboard/dashboard.spec.ts` |
| TC-18 | waste collection history chart is titled | Dashboard | Medium | `tests/e2e/dashboard/dashboard.spec.ts` |
| TC-19 | new account is told to upload data for an AI insight | Dashboard | Medium | `tests/e2e/dashboard/dashboard.spec.ts` |
| TC-20 | collection map section is shown | Dashboard | Medium | `tests/e2e/dashboard/dashboard.spec.ts` |
| TC-21 | sidebar shows the available modules | Dashboard | High | `tests/e2e/dashboard/dashboard.spec.ts` |
| TC-22 | upcoming modules are marked Soon | Dashboard | Low | `tests/e2e/dashboard/dashboard.spec.ts` |
| TC-23 | session survives a page reload | Dashboard | High | `tests/e2e/dashboard/dashboard.spec.ts` |
| TC-24 | sidebar opens Waste Data | Waste Data | High | `tests/e2e/waste-data/waste-data.spec.ts` |
| TC-25 | four summary cards are shown | Waste Data | Medium | `tests/e2e/waste-data/waste-data.spec.ts` |
| TC-26 | import and export actions are offered | Waste Data | Medium | `tests/e2e/waste-data/waste-data.spec.ts` |
| TC-27 | default filters cover all areas, types and 30 days | Waste Data | Medium | `tests/e2e/waste-data/waste-data.spec.ts` |
| TC-28 | area parameters list Talamban areas | Waste Data | Medium | `tests/e2e/waste-data/waste-data.spec.ts` |
| TC-29 | unmatched area search shows the empty state | Waste Data | High | `tests/e2e/waste-data/waste-data.spec.ts` |
| TC-30 | page stays usable when data requests fail | Waste Data | High | `tests/e2e/waste-data/waste-data.spec.ts` |
| TC-31 | sidebar opens Route Planning | Route Planning | High | `tests/e2e/routes/route-planning.spec.ts` |
| TC-32 | four operation metrics are shown | Route Planning | Medium | `tests/e2e/routes/route-planning.spec.ts` |
| TC-33 | operation controls are offered | Route Planning | High | `tests/e2e/routes/route-planning.spec.ts` |
| TC-34 | collection report is disabled before an operation | Route Planning | High | `tests/e2e/routes/route-planning.spec.ts` |
| TC-35 | map legend explains the markers | Route Planning | Low | `tests/e2e/routes/route-planning.spec.ts` |
| TC-36 | unmatched route search shows no routes | Route Planning | Medium | `tests/e2e/routes/route-planning.spec.ts` |
| TC-38 | account details show the signed-in username | Settings & Responsive | High | `tests/e2e/profile-or-settings/settings.spec.ts` |
| TC-39 | profile and password actions are offered | Settings & Responsive | Medium | `tests/e2e/profile-or-settings/settings.spec.ts` |
| TC-40 | data preferences section is listed | Settings & Responsive | Low | `tests/e2e/profile-or-settings/settings.spec.ts` |
| TC-41 | upcoming sections are marked Soon | Settings & Responsive | Low | `tests/e2e/profile-or-settings/settings.spec.ts` |
| TC-42 | account details are visible on mobile | Settings & Responsive | Medium | `tests/e2e/profile-or-settings/settings.spec.ts` |
| TC-43 | account details are visible on desktop | Settings & Responsive | Medium | `tests/e2e/profile-or-settings/settings.spec.ts` |
