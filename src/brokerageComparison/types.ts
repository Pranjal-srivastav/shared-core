/**
 * Compare brokerage plan API — GET /orders/v2/compare_brokerage_plan
 * Parsed JSON is normalised to camelCase; raw body may be snake_case or camelCase.
 */

export type CompareBrokerageSegment = 'STOCK' | 'OPT' | 'FUT';

export interface CompareBrokeragePlanSlice {
  brokerCode: string;
  planType: string;
  calculatedBrokeragePaise: number;
  actualBrokerageRule: string;
  explanation: string;
}

export interface CompareBrokeragePlanResponse {
  nubraPerLot: CompareBrokeragePlanSlice;
  nubraPerOrder: CompareBrokeragePlanSlice;
  otherBroker: CompareBrokeragePlanSlice;
  cheapestBrokerCode: string;
  cheapestBrokeragePaise: number;
  aiSummary: string;
}

/** Normalised data for matrix + AI insight UI. */
export interface CompareBrokeragePlanViewModel {
  headers: [string, string, string];
  brokeragePlanRow: [string, string, string];
  brokeragePaidRow: [string, string, string];
  /** Index 0–2: column with lowest brokerage. */
  bestPlanColumnIndex: 0 | 1 | 2;
  summaryMessage: string;
}

export interface CompareBrokeragePlanRequest {
  segment: CompareBrokerageSegment;
  brokerCode: string;
  tradeQty: number;
}

/** Trader persona (client-side copy only). */
export type TraderPersonaCopy = {
  badge: string;
};
