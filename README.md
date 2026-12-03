# Stand website

The public marketing website for Stand. This is a separate React/Vite repository
from the event application (`stand-frontend`) and the AWS API (`stand-backend`).
Changes here do not automatically change game screens or backend behavior.

## Local development

Use Node.js 20 (the version used by CI) and npm. From this repository's root:

```bash
npm ci
npm run dev
```

Vite prints the local URL. Use `npm run build` to generate `dist/` and
`npm run preview` to serve that production build locally. CI runs `npm ci` and
`npm run build` for pull requests to `dev` and `main`. `amplify.yml` describes
the hosted build; local builds do not deploy the site.

## Where to work

- `src/App.jsx` and `src/components/`: page structure and sections.
- `src/locales/` and `src/i18n/`: language content and selection.
- `src/data/`, `src/constants/` and `public/`: site data and static assets.
- `src/index.css` and `tailwind.config.js`: styling.

Keep Spanish and English content consistent when editing copy. Only add assets
that are authorized for use, and optimize them for web delivery.

## Collaboration

Work on a descriptive branch from the agreed up-to-date base, inspect
`git status` and the diff before committing, and open a pull request for review.
Do not commit credentials, local environment files, generated dependencies or
unnecessary large files. Coordinate any links or integration changes with the
other repositories and obtain authorization before deployment.
