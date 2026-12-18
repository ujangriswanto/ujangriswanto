# Implementation Notes

## What changed

- Replaced the page rendered by `index.html` with a React app built by Vite.
- Added reusable page sections, a data module for profile content, navy/blue design tokens, and responsive CSS.
- Added an accessible mobile navigation, a theme toggle that follows the system preference until a choice is saved, a skip link, visible focus states, and a reduced-motion mode.
- Preserved the original static entry point at `legacy/index.html`; legacy styles, scripts, vendor libraries, and image files remain in place. The React app does not load the legacy jQuery/Bootstrap plugins.
- Updated the page language and SEO/social metadata. No canonical URL was added because a final domain is not configured.

## Content decisions

- Preserved the two role dates, job titles, organization, work responsibilities, existing skills, service descriptions, email, and location. The undated “2 years 8 months” tenure label was left out rather than recalculated.
- The owner confirmed the phone number and Facebook, Instagram, and LinkedIn links for continued display. The existing Twitter link was not selected and is omitted.
- No CV, completed project, certification, credential, statistic, or email-submission form was present, so none was invented or added.
- Social links open in a new tab with `rel="noopener noreferrer"`. The contact form remains absent because no delivery service is configured.

## Run and build

- `npm install` — install dependencies.
- `npm run dev` — start the local Vite development server.
- `npm run build` — create a production build in `dist/`.
- `npm run preview` — serve the production build locally.

## Verification

- `npm run build` succeeds and outputs the static production site to `dist/`.
- `npm install` reported zero known vulnerabilities at install time. Vite emits two non-fatal module-directive notices from Lucide React during production bundling.
- Served the production build with `vite preview`; the page rendered with no browser console/page errors or failed HTTP requests.
- Tested responsive layouts at 320, 375, 768, 1024, and 1440 px; none had horizontal overflow.
- Tested the mobile menu's expanded state, Escape close, and focus return after close/navigation.
- Tested system light-theme fallback, manual theme toggle, and persistence after reload.
- Tested the skip link and reduced-motion behavior.
- Checked internal anchor targets, labelled buttons/links, section labels, image loading, and external-link `rel` attributes; all checks passed.
- Measured representative foreground/background contrast ratios above WCAG AA thresholds in both themes (body text, secondary text, accent, and primary-button label).
- `git diff --check` passes after normalizing the edited HTML file's line endings.

No separate automated test or lint suite is configured.
