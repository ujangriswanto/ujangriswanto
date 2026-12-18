# Legacy Website Audit and Migration Plan

## Discovery scope

Reviewed the complete portfolio prompt, the repository contents, `index.html`, the legacy stylesheet and scripts, the README, image assets, and the GitHub Actions workflow. Opened the legacy `index.html` in a browser to confirm that its sections and current navigation render. The page has no package manifest or local build/test configuration.

## Existing structure

This repository currently serves a single static HTML page:

| Path | Purpose |
| --- | --- |
| `index.html` | Indonesian-language portfolio, metadata, navigation, all page sections, footer, and script/style references. |
| `assets/css/style.css` | 47 KB DevFolio-derived stylesheet plus several later, overlapping custom theme overrides. |
| `assets/js/main.js` | jQuery-based navigation, scrollspy, back-to-top, typed text, and optional plugin initialization. |
| `assets/vendor/` | Local Bootstrap 4, jQuery, Font Awesome, Ionicons, Typed.js, Waypoints, CounterUp, Owl Carousel, Venobox, easing, and email-form validation assets. |
| `assets/img/` | Five image assets: banner (5184×3456), overlay background (1920×1055), profile photo (606×594), GitHub header (1700×460), favicon (32×32), and touch icon (180×180). |
| `README.md` | GitHub profile README, including externally hosted profile graphics and a generated snake graphic; it is not the website's setup guide. |
| `.github/workflows/snake.yml` | Scheduled/manual `output`-branch generation for the GitHub profile snake graphic; it does not deploy the portfolio website. |

No `package.json`, React source, CV/PDF, project-detail page, certifications list, contact form, sitemap, robots file, deployment configuration, or test suite was found.

## Page, content, and interactions

The website has one route and five navigable areas:

1. **Beranda / hero** — name, cybersecurity and web-development positioning, animated role text, short introduction, contact CTA, and availability statement.
2. **Tentang** — professional summary and two listed roles at Dinas Komunikasi dan Informatika Kabupaten Ciamis, with dates and responsibilities.
3. **Keahlian** — six skill/focus cards covering web development, vulnerability analysis/testing, security monitoring, secure web development, security mindset, and data analysis.
4. **Layanan** — web development, web-security awareness, and responsive-interface service descriptions.
5. **Kontak** — Pangandaran location, phone, email, profile photo, and Facebook, Instagram, Twitter, and LinkedIn links.

The footer contains the owner's name and a short brand statement. The page has no project entries, certifications, downloadable CV, or message form; none should be invented during migration.

Existing behaviors include anchor-based smooth navigation, responsive Bootstrap collapse navigation, typed hero text, navbar scroll-state updates, a scroll-to-top control, hover styling, hero/service animations, and reduced-motion CSS. The displayed social links and contact details are explicit links in the current HTML. The current tenure label says “2 tahun 8 bulan”; it is not derived from the role dates and may be stale. Social usernames also differ from the displayed name, so account ownership should not be inferred.

## Assets and external integrations

- The local profile photo and favicon/touch icon are used by the current page. The large banner and overlay image exist but are not needed by the new abstract hero direction; the GitHub header belongs to the README.
- All local `href`/`src` references in the legacy page were checked and resolve. External social destinations were not independently verified.
- Runtime libraries are local; no remote script, analytics, API, or email service is configured.
- The legacy email-form validator is bundled but no matching form exists. The CounterUp, Owl Carousel, and Venobox initializers target absent page elements; they are unused on this page.
- There is no CV file to link. No existing public project or certification evidence appears in the website or repository.

## Findings and migration risks

- The current stylesheet contains duplicated theme layers and several theme overrides: it begins with light/blue styles, adds a green cybersecurity theme, then replaces it with a dark green theme. This conflicts with the requested navy/blue palette and makes selective CSS reuse risky.
- The page loads multiple legacy frameworks and icon fonts for interactions it does not use. Carrying these dependencies into React would add weight and retain jQuery/Bootstrap coupling.
- There is no React/build/test foundation; adopting Vite requires adding a package manifest and lockfile, app entry points, and a production build command.
- Some semantics need improvement: there is no skip link, the contact `id` is on a `div` rather than the section landmark, and the heading levels are inconsistent. The navigation button has an accessible label, social links have names, and the profile photo has alt text.
- The current page contains a mobile menu and responsive Bootstrap grid, but viewport-specific overflow and keyboard behavior have not been comprehensively tested.
- The phone number and social accounts are personal contact destinations. Reuse should be limited to what the owner confirms; do not imply identity ownership for ambiguous social handles.
- Preserve factual role titles, dates, organization, responsibilities, skills, services, and email. Do not convert suggested project ideas into completed work or create credentials, metrics, achievements, or a CV.
- Do not carry the contact phone into the new site without confirmation. Keep the existing public email available unless the owner requests otherwise.

## Keep / improve / replace

| Decision | Elements |
| --- | --- |
| **Keep** | Indonesian content and verified work history; relevant skills and service descriptions; name, email, profile image, favicon, and safe existing professional context. |
| **Improve** | Information hierarchy, section semantics, navigation and focus behavior, responsive layout, motion handling, SEO/social metadata, image loading, and clear content presentation. |
| **Replace** | Static HTML/jQuery/Bootstrap page implementation, duplicated legacy CSS theme, icon fonts, and unused plugin-driven interactions with React components, plain CSS design tokens, and Lucide React. |
| **Omit unless confirmed/available** | Personal phone number and ambiguous social accounts; CV download, project cards, certifications, contact form, and unconfigured email submission. |

## Proposed React structure

```text
index.html
public/
  assets/
    img/
src/
  App.jsx
  main.jsx
  data/
    portfolio.js
  components/
    Header.jsx
    sections/
      Hero.jsx
      About.jsx
      Experience.jsx
      Skills.jsx
      Services.jsx
      Contact.jsx
    Footer.jsx
  styles/
    tokens.css
    global.css
    portfolio.css
docs/
  LEGACY_AUDIT.md
  IMPLEMENTATION_NOTES.md
```

Use React and Vite with a small dependency set, CSS custom properties, and Lucide React. Keep content in a data module, preserve existing relevant sections, and use native anchor navigation rather than adding routing for a one-page site.

## Migration plan

1. **Foundation:** Add the React/Vite entry point and scripts while preserving legacy source files and assets until the new page builds and is verified.
2. **Design system:** Introduce the specified navy/blue palette, typography fallbacks, spacing/layout tokens, visible focus states, and reduced-motion rules.
3. **Content and components:** Move confirmed content into data and implement semantic header, hero, about/experience, grouped skills, services, contact, and footer components. Keep project/certification areas out until factual material exists.
4. **Interactions:** Add accessible mobile navigation, persisted theme preference with system-theme fallback, section reveal transitions that do not hide content, and clear action targets. Do not add a fake contact form.
5. **Quality and handover:** Verify production build, keyboard behavior, theme persistence, local assets, page metadata, and layouts at 320, 375, 768, 1024, and 1440 px; document confirmed omissions and commands in the README and implementation notes.

## Migration preservation and confirmation

- The original tracked `index.html` has been preserved as `legacy/index.html`; the current root `index.html` is the Vite entry point. The legacy CSS, JavaScript, vendor libraries, and image assets remain unchanged.
- The owner confirmed the phone number and Facebook, Instagram, and LinkedIn links for continued display. The Twitter URL was not selected and is omitted from the new site.
- No CV, public project record, or certification was available to add. These sections remain omitted until verifiable materials are supplied.
