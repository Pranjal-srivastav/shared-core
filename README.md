# @pranjal/shared-core

Shared **constants**, **helpers**, and **services** consumed by mobile app and web.

## Install

```bash
npm install @pranjal/shared-core
```

## Usage

```ts
import {
  APP_NAME,
  nonEmptyString,
  fetchJson,
} from '@pranjal/shared-core';
```

## Develop

```bash
npm install
npm run build
npm run check
```

## Publish (npm)

1. Change the `name` in `package.json` to `@<your-npm-username>/shared-core` if yours differs.
2. Bump `version` (semver).
3. `npm login` then `npm publish --access public`.

## GitHub

Create a public repo and push this folder. Do not commit `node_modules/` or `dist/` is optional — CI can build before publish, or commit `dist/` for git installs.
