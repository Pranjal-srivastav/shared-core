# @pranjal/shared-core

Brokerage comparison **types**, **constants**, **helpers**, **portable service** (`fetchCompareBrokeragePlan`), and **error mapping** for web and mobile.

## Install

```bash
npm install @pranjal/shared-core
```

## Usage

```ts
import {
  fetchCompareBrokeragePlan,
  mapUiSegmentToApi,
  buildCompareBrokerageViewModel,
  getBrokerageComparisonErrorMessage,
  COMPARE_BROKERAGE_PLAN_API_PATH,
} from '@pranjal/shared-core';

// Web (axios example)
await fetchCompareBrokeragePlan(
  { segment: 'OPT', brokerCode: 'DHAN', tradeQty: 12 },
  {
    request: (path) =>
      axiosClient.get(path).then((r) => r.data),
  },
);
```

`COMPARE_BROKERAGE_PLAN_API_PATH` is path-only (`/orders/v2/compare_brokerage_plan`); your app should use the same origin/base URL as your API.

## Use locally from app / web (no npm publish)

From a sibling folder (e.g. `Desktop/nubra-mobile-app` next to `Desktop/shared-core`), add to `package.json`:

```json
"@pranjal/shared-core": "file:../shared-core"
```

Then install (`yarn` or `npm install`). The `prepare` script builds `dist/` automatically. After you change `shared-core` source, run `npm run build` inside `shared-core` (or rely on your editor) and reload the app.

**React Native:** point Metro `watchFolders` at `../shared-core` so the bundler sees the linked package (already done in this repo’s mobile demo wiring if you copied it).

## Develop

```bash
npm install
npm run build
npm run check
```

## Publish

1. Set `"name"` to `@<your-npm-username>/shared-core` if needed.
2. Bump `version`, then `npm login` and `npm publish --access public`.

## GitHub

Push this repo publicly; do not commit `node_modules/`. `dist/` is gitignored — `npm publish` runs `build` via `prepublishOnly`.
