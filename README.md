# EcoRoute Playwright suite

**Status:** type-checks and lists correctly, but has NOT been run against ecorouteai.com. Page paths, labels, roles and API patterns are assumptions.

## Setup
    npm install
    npx playwright install chromium
    cp .env.example .env.test   # add a test account
    npm test
    npm run report

Without a test account, signed-in tests are skipped.

## First run checklist
1. `npm run codegen`, then correct `test-data/app.ts` (paths, API patterns, places).
2. Correct the locators in `pages/`.
3. Run one folder at a time: `npx playwright test e2e/auth`.
4. Remove or replace any test for a feature the site does not have. If the site is wrong rather than the test, report a bug.

## Test case matrix
| ID | Title | Module | Priority | Spec file |
|---|---|---|---|---|
| TC-01 | valid login leaves the login page | Authentication & Session | High | `tests/e2e/auth/auth.spec.ts` |
| TC-02 | wrong password shows an error and stays on login | Authentication & Session | High | `tests/e2e/auth/auth.spec.ts` |
| TC-03 | empty form is not accepted | Authentication & Session | Medium | `tests/e2e/auth/auth.spec.ts` |
| TC-04 | malformed email is flagged as invalid | Authentication & Session | Medium | `tests/e2e/auth/auth.spec.ts` |
| TC-05 | logout ends the session and protects the planner | Authentication & Session | High | `tests/e2e/auth/auth.spec.ts` |
| TC-06 | signed-out visit to planner redirects to login | Authentication & Session | High | `tests/e2e/auth/auth.spec.ts` |
| TC-07 | signed-out visit to profile redirects to login | Authentication & Session | High | `tests/e2e/auth/auth.spec.ts` |
| TC-08 | valid origin and destination return route options | Route Planning | High | `tests/e2e/routes/planning.spec.ts` |
| TC-09 | eco-friendly preference can be selected and searched | Route Planning | High | `tests/e2e/routes/planning.spec.ts` |
| TC-10 | switching to fastest replaces the eco selection | Route Planning | Medium | `tests/e2e/routes/planning.spec.ts` |
| TC-11 | walking mode returns walking results | Route Planning | Medium | `tests/e2e/routes/planning.spec.ts` |
| TC-12 | cycling mode returns cycling results | Route Planning | Medium | `tests/e2e/routes/planning.spec.ts` |
| TC-13 | empty locations show validation and no results | Route Planning | High | `tests/e2e/routes/planning.spec.ts` |
| TC-14 | missing destination shows validation | Route Planning | Medium | `tests/e2e/routes/planning.spec.ts` |
| TC-15 | unknown location shows an error | Route Planning | High | `tests/e2e/routes/planning.spec.ts` |
| TC-16 | unreachable destination shows a no-route state | Route Planning | Medium | `tests/e2e/routes/planning.spec.ts` |
| TC-17 | route API 500 shows an error, not results | Route Planning | High | `tests/e2e/routes/planning.spec.ts` |
| TC-18 | empty route response shows the fallback message | Route Planning | Medium | `tests/e2e/routes/planning.spec.ts` |
| TC-19 | selected route shows a summary | Trip Details & Actions | High | `tests/e2e/booking-or-trips/trip-details.spec.ts` |
| TC-20 | summary shows distance with a unit | Trip Details & Actions | High | `tests/e2e/booking-or-trips/trip-details.spec.ts` |
| TC-21 | summary shows travel time | Trip Details & Actions | High | `tests/e2e/booking-or-trips/trip-details.spec.ts` |
| TC-22 | summary shows an eco or exposure score | Trip Details & Actions | High | `tests/e2e/booking-or-trips/trip-details.spec.ts` |
| TC-23 | searched places remain in the inputs | Trip Details & Actions | Low | `tests/e2e/booking-or-trips/trip-details.spec.ts` |
| TC-24 | route results persist after reload | Trip Details & Actions | Medium | `tests/e2e/booking-or-trips/trip-details.spec.ts` |
| TC-25 | saving a route confirms success | Trip Details & Actions | Medium | `tests/e2e/booking-or-trips/trip-details.spec.ts` |
| TC-26 | profile page shows the current name | Account, History, Errors & Responsive | Medium | `tests/e2e/profile-or-settings/account.spec.ts` |
| TC-27 | saving the profile sends the new name | Account, History, Errors & Responsive | Medium | `tests/e2e/profile-or-settings/account.spec.ts` |
| TC-28 | history page opens with its heading | Account, History, Errors & Responsive | Medium | `tests/e2e/profile-or-settings/account.spec.ts` |
| TC-29 | empty history shows an empty state | Account, History, Errors & Responsive | Low | `tests/e2e/profile-or-settings/account.spec.ts` |
| TC-30 | history API 500 shows an error | Account, History, Errors & Responsive | High | `tests/e2e/profile-or-settings/account.spec.ts` |
| TC-31 | planner is usable without sideways scrolling on mobile | Account, History, Errors & Responsive | Medium | `tests/e2e/profile-or-settings/account.spec.ts` |
| TC-32 | planner is usable without sideways scrolling on desktop | Account, History, Errors & Responsive | Medium | `tests/e2e/profile-or-settings/account.spec.ts` |
