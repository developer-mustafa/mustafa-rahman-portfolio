# Tasks

## 1. Proposal approval
- [x] 1.1 Prepare the proposal, design, and specification.
- [ ] 1.2 Obtain explicit user approval for this OpenSpec proposal before modifying application source.

## 2. Instrumentation
- [ ] 2.1 Install `@vercel/analytics` in the React/Vite app and update its lockfile.
- [ ] 2.2 Render the React `Analytics` component once in the shared application root without custom events or user-supplied properties.

## 3. Verification and release
- [ ] 3.1 Run the app's lint, tests, and production build; address failures attributable to this change.
- [ ] 3.2 Verify portfolio and roadmap rendering, themes, responsive layouts, and behavior when analytics is blocked.
- [ ] 3.3 Obtain required approval before pushing changes or deploying to production.
- [ ] 3.4 After an authorized Vercel deployment, verify page-view collection for both routes; report any limitations.
