# Proposal: Vercel Web Analytics

## Why
Vercel Web Analytics is enabled for the project, but the React application does not yet load the analytics client. Add the client so supported deployments can collect page views.

## What Changes
- Add `@vercel/analytics` to the React/Vite application and render its React `Analytics` component once at the shared application root, covering both the portfolio and roadmap.
- Verify the application continues to function when analytics is unavailable or blocked.
- Verify collection on a Vercel deployment after the change is deployed; local development alone cannot establish production collection.

## Capabilities
- `web-analytics`: Collect page views using Vercel Web Analytics in supported deployments.

## Impact
- Application changes are limited to `react-with-vite/src/main.jsx`, `react-with-vite/package.json`, and the corresponding lockfile, plus tests if needed.
- No changes to portfolio content or data modules. No custom events, personally identifiable event properties, database, authentication, or security-header changes are proposed.
- Web Analytics events count toward the team's Vercel usage. Collection begins only after the instrumented application is deployed; no historical data is backfilled.
- Deployment and pushing to a remote remain subject to the repository's approval gates.

## Risks and rollback
- Ad blockers, browser privacy controls, or network restrictions can prevent individual events; analytics must not block the application. Usage may incur charges depending on the team's plan and consumption.
- To roll back application instrumentation, remove the component and dependency and redeploy with approval. Disabling Web Analytics in the Vercel project is a separate configuration change requiring authorization.
