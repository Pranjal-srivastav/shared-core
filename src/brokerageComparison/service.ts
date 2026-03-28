import { COMPARE_BROKERAGE_PLAN_API_PATH } from './constants.js';
import { parseCompareBrokeragePlanResponse } from './helpers.js';
import type {
  CompareBrokeragePlanRequest,
  CompareBrokeragePlanResponse,
} from './types.js';

export type CompareBrokerageFetchDeps = {
  /** GET `pathWithQuery` (path + query string, e.g. `/orders/v2/compare_brokerage_plan?segment=...`) and return parsed JSON body. */
  request: (pathWithQuery: string) => Promise<unknown>;
};

/**
 * Portable compare-brokerage fetch: supply `request` from your HTTP client (axios, fetch, etc.).
 * Mobile: `request: (p) => apiClient.get(p).then(r => r.data)`
 * Web: `request: (p) => axiosClient.get(p).then(r => r.data)`
 */
export async function fetchCompareBrokeragePlan(
  params: CompareBrokeragePlanRequest,
  deps: CompareBrokerageFetchDeps,
): Promise<CompareBrokeragePlanResponse> {
  const search = new URLSearchParams({
    segment: params.segment,
    broker_code: params.brokerCode,
    trade_qty: String(params.tradeQty),
  }).toString();
  const pathWithQuery = `${COMPARE_BROKERAGE_PLAN_API_PATH}?${search}`;
  const data = await deps.request(pathWithQuery);
  const parsed = parseCompareBrokeragePlanResponse(data);
  if (!parsed) {
    throw new Error('Invalid compare brokerage response');
  }
  return parsed;
}
