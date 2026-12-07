# React Ionify

React Ionify is a runnable React integration and configuration reference for the
[@ionify/ionify](https://www.npmjs.com/package/@ionify/ionify) SDK. The app uses
React Router, React Query, Zustand, CSS and dependency optimization. It includes
a local demo login and screens that show build-time defines and browser-visible
environment values.

- [Annotated runnable config](ionify.config.ts)
- [Configuration coverage and typed alternatives](docs/configuration.md)
- [Ionify docs](https://ionify.cloud/configs)

## Get started

Use Node.js 22.12+ or Node.js 24. The lockfile pins `@ionify/ionify@0.1.39`.

```sh
npm ci
cp .env.example .env
npm run dev
```

Open the URL printed by Ionify. Use a sample username and a password of at least
six characters to reach the configuration demo. Values in `.env.example` are
public sample data. Build with `npm run build` and serve `dist/` with a static
server that sends `index.html` for React Router document navigations.
Run `npm run typecheck` to check the TypeScript integration.

The Vite commands remain available for comparing the same UI. Ionify's config
reference is in `ionify.config.ts` and the coverage inventory.

![React Ionify login](docs/screenshots/login.png)
![React Ionify home](docs/screenshots/home.png)
