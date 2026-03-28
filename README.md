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
