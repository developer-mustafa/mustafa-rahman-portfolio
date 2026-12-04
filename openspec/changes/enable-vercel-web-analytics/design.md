# Design: Vercel Web Analytics

## Context and approach
The application is a React/Vite SPA. `src/main.jsx` selects either the portfolio or `/roadmap` and mounts both under a shared React root. Install the official `@vercel/analytics` package in `react-with-vite` and render its React `Analytics` component exactly once alongside the selected page inside the shared root. Follow the current official React/Vite integration guidance when implementing.

The component is independent of application state, receives no user-provided event properties, and renders no visible controls. It should not alter existing layouts, theme support, motion, accessibility, navigation, or application data. This design adds no custom events or identity tracking.

## Verification and limitations
- Run the repository's lint, test, and production build commands in `react-with-vite`.
- Verify the portfolio and roadmap still render at desktop and mobile sizes, including both themes, and that blocking the analytics script does not prevent normal use.
- After an authorized Vercel deployment, inspect a page-view request or the Vercel dashboard for both routes. The Vite development server and browser debug messages alone do not prove live event collection.
- Analytics events may be blocked by client privacy tools or network policies; Vercel usage and applicable privacy requirements should be reviewed by the project owner.

## Rollback
Remove the component and dependency and redeploy with approval. Turning off the already-enabled project setting is a separate authorized operation.
