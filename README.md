# de Wit& Website

Responsive marketing website for de Wit&, built with React, TypeScript, Vite, and React Router.

## Requirements

- Node.js
- pnpm 10.14 or later

## Getting started

```sh
pnpm install
pnpm dev
```

Vite serves the development site locally and enables hot reload.

## Commands

```sh
pnpm typecheck  # TypeScript type checking
pnpm test       # Run the Vitest suite
pnpm build      # Build the client and server bundles
pnpm start      # Serve the production build
```

Run `pnpm build` before `pnpm start`.

## Main routes

- `/` — Home
- `/services` — Services and Approach
- `/about` — About Camila
- `/leaders` — Executive coaching
- `/programs/team-development` — Team development
- `/contact` — Enquiry form
- `/privacy` — Privacy notice

The legacy `/book` route redirects to Contact. Legacy home enquiry URLs with a `support` query or `#enquiry` also redirect to Contact. Service links can pass a `support` query to preselect the enquiry form option.

## Contact form

The Contact page uses a Netlify-detected `lead-enquiry` form with URL-encoded submission, a honeypot field, and required name, email, and message inputs. Optional fields include organisation and support type.

## Project structure

- `client/App.tsx` — Shared header, footer, and route definitions
- `client/pages/Index.tsx` — Home and Contact pages
- `client/pages/DetailPages.tsx` — Services, About, coaching, team development, and privacy pages
- `client/global.css` — Global styles and responsive layouts
- `index.html` — Vite document and static Netlify form detection markup
