# Design: Bengali Full-Stack Roadmap

## Context and goals
The repository contains an existing React/Vite portfolio. Introduce the requested experience as a distinct route rather than replace existing portfolio content. Use Bengali as the interface language, with familiar English technical terms where helpful. The experience defaults to dark and accommodates different viewport sizes and light mode.

## Approach
- Keep roadmap content in a separate data module, grouped by learning stage so topics and resource links can be updated independently as technology changes.
- Build an accessible responsive learning dashboard with an overview, stage navigation, topic details, and practical next steps. Use the active Material Design 3 system and its design tokens for controls and visual hierarchy.
- Provide interactive stage navigation and filtering; avoid representing sample progress as actual user progress. Session-only selections do not persist.
- Preserve the portfolio route and its existing features. Ensure direct navigation and refresh work for the new route under the existing SPA deployment.
- Validate keyboard operation, mobile layout, color contrast, resource links, lint, production build, and existing tests.

## Non-goals
- Accounts, user profiles, saved progress, database changes, automatic claims of live technology updates, and modifications to portfolio facts.

## Risks
- Third-party learning resources can change; use stable official resources and keep the content data-driven for later maintenance.
- Adding Material Web to an existing Vite app requires careful registration and visual isolation to avoid affecting the portfolio.
