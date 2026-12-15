## Feature development

- For non-trivial implementation, fixes, and refactors, read
  `.github/skills/senior-feature-dev/SKILL.md`, inspect first, present a plan,
  and wait for user approval before changing code. For trivial changes, give
  a short note and proceed. An explicitly approved plan is approval to implement.
- Ask about design-affecting ambiguities and report what was not verified.
- Do not create branches, commits or PRs, push, deploy, or perform destructive
  operations without the user's explicit request or approval.

## stand-website conventions

### Scope and tooling

- Marketing landing page for Stand: React 18 JSX, Vite, Tailwind CSS and Lucide React.
- No TypeScript, React Router, authentication or backend mail service. Keep the bundle small; no heavy libraries or state management.
- Section components live in `src\components\`, one file per section. Use Tailwind for styling and Lucide for icons, not emoji or custom SVGs.
- Commands: `npm run dev`, `npm run build`, `node scripts\check-website.mjs`. On Windows, use `npm.cmd` when PowerShell blocks script wrappers.
- Deployment: pushing to `main` triggers AWS Amplify. Build configuration is in `amplify.yml`; PR build checks are in `.github\workflows\ci.yml`. Do not push or deploy without an explicit request.
- When the sibling backend checkout is available, `../stand-backend/docs/COPILOT.md` explains the shared PyCharm setup and discovery limitations.

### Structure and behavior

- Section order in `src\App.jsx`: Navbar, Hero, About (benefits), HowItWorks, Catalog, ClientLogos (real pilots), Pricing, FAQ, Contact, Footer.
- MobileCTA links to plans after the hero and hides at pricing, contact, footer or while the mobile menu is open.
- Preserve native section anchors, accessible keyboard navigation, visible focus and reduced-motion support.
- Login CTA: `https://playstand.app/login`. Event checkout: `https://playstand.app/billing/checkout`. Both open in a new tab with `rel="noopener noreferrer"`. Enterprise links to `#contact`.
- Contact opens a `mailto:` draft, not a confirmed delivery. Do not claim that a message was sent, show an unavailable WhatsApp option or add placeholder legal links.

### Brand, assets and content

- Canonical brand hex values live in `src\constants\brandColors.js`, imported by `tailwind.config.js`. Prefer Tailwind brand utilities and radius tokens: `rounded-card`, `rounded-control`, `rounded-pill`.
- Warm light surfaces (`brand.paper`), charcoal text and orange CTAs with dark text. No continuous decorative animation.
- Typography: Space Grotesk headings and DM Sans body.
- Shared classes in `src\index.css`: `section-shell`, `eyebrow`, `section-title`, `body-copy`, `button-primary`, `button-secondary`, `text-link`, `field`.
- Use optimized assets in `public\`. The UI wordmark is `src/components/Wordmark.jsx` (Space Grotesk 700); transparent exports are `/images/stand-logo-dark.png`, `/images/stand-logo-light.png`, and `/images/stand-logo-dot.png`. The favicon uses the dot.
- Preserve intrinsic image proportions. Respect EXIF orientation when generating derivatives; show pilot photos without cropping. Below-fold images are lazy-loaded with explicit dimensions.
- Copy lives in `src\locales\es.json` and `en.json`; preserve translation and placeholder parity. Focus on brands and agencies, participation, experience and optional contact capture.
- Keep proof factual: Zoco is a nightclub pilot with 257 users, not a corporate reference. Never fabricate testimonials, metrics or product screenshots.
- For landing-page creation or optimization, follow `.github\skills\landing-page-mastery\SKILL.md` and its references without treating benchmark conversion lifts as guaranteed results.