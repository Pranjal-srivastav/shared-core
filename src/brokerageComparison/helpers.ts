import {
  BROKERAGE_SEGMENT_TO_API,
  BROKERAGE_UI_BROKER_TO_API,
  type UiSegmentKey,
} from './constants.js';
import type {
  CompareBrokeragePlanResponse,
  CompareBrokeragePlanSlice,
  CompareBrokeragePlanViewModel,
  CompareBrokerageSegment,
  TraderPersonaCopy,
} from './types.js';

export function mapUiSegmentToApi(segment: string): CompareBrokerageSegment {
  const key = segment.toLowerCase() as UiSegmentKey;
  return BROKERAGE_SEGMENT_TO_API[key] ?? 'OPT';
}

export function mapUiBrokerToApi(broker: string): string {
  const k = broker.toLowerCase().trim();
  return BROKERAGE_UI_BROKER_TO_API[k] ?? 'DHAN';
}

/** Convert paise (integer) to a compact ₹ display string. */
export function formatBrokeragePaise(paise: number): string {
  if (!Number.isFinite(paise)) {
    return '—';
  }
  const rupees = paise / 100;
  const rounded = Math.round(rupees * 100) / 100;
  if (Number.isInteger(rounded)) {
    return `₹${rounded}`;
  }
  return `₹${rounded.toFixed(2)}`;
}

function sliceFromUnknown(
  raw: Record<string, unknown> | CompareBrokeragePlanSlice | undefined,
): CompareBrokeragePlanSlice | null {
  if (!raw || typeof raw !== 'object') {
    return null;
  }
  const o = raw as Record<string, unknown>;
  const code = (o.broker_code ?? o.brokerCode) as string | undefined;
  const plan = (o.plan_type ?? o.planType) as string | undefined;
  const paise = Number(
    o.calculated_brokerage_paise ?? o.calculatedBrokeragePaise,
  );
  const rule = (o.actual_brokerage_rule ?? o.actualBrokerageRule) as
    | string
    | undefined;
  const expl = o.explanation as string | undefined;
  if (code == null || plan == null || !Number.isFinite(paise) || rule == null) {
    return null;
  }
  return {
    brokerCode: code,
    planType: plan,
    calculatedBrokeragePaise: paise,
    actualBrokerageRule: rule,
    explanation: expl ?? '',
  };
}

/** Accept raw JSON whether keys are snake_case or camelCase; output is camelCase. */
export function parseCompareBrokeragePlanResponse(
  raw: unknown,
): CompareBrokeragePlanResponse | null {
  if (!raw || typeof raw !== 'object') {
    return null;
  }
  const r = raw as Record<string, unknown>;

  const nubraLot = sliceFromUnknown(
    (r.nubra_per_lot ?? r.nubraPerLot) as Record<string, unknown> | undefined,
  );
  const nubraOrder = sliceFromUnknown(
    (r.nubra_per_order ?? r.nubraPerOrder) as
      | Record<string, unknown>
      | undefined,
  );
  const other = sliceFromUnknown(
    (r.other_broker ?? r.otherBroker) as Record<string, unknown> | undefined,
  );

  if (!nubraLot || !nubraOrder || !other) {
    return null;
  }

  const cheapestCode = (r.cheapest_broker_code ?? r.cheapestBrokerCode) as
    | string
    | undefined;
  const cheapestPaise = Number(
    r.cheapest_brokerage_paise ?? r.cheapestBrokeragePaise,
  );
  const aiSummary = (r.ai_summary ??
    r.aiSummary ??
    r.summary_message ??
    r.summaryMessage) as string | undefined;

  if (
    cheapestCode == null ||
    !Number.isFinite(cheapestPaise) ||
    aiSummary == null
  ) {
    return null;
  }

  return {
    nubraPerLot: nubraLot,
    nubraPerOrder: nubraOrder,
    otherBroker: other,
    cheapestBrokerCode: cheapestCode,
    cheapestBrokeragePaise: cheapestPaise,
    aiSummary,
  };
}

/**
 * Tick column = lowest `calculatedBrokeragePaise` among the three matrix columns.
 * On ties, prefers column matching API `cheapestBrokerCode` + `cheapestBrokeragePaise`; else lowest index.
 */
export function resolveCheapestColumnIndex(
  res: CompareBrokeragePlanResponse,
): 0 | 1 | 2 {
  const slices: [
    CompareBrokeragePlanSlice,
    CompareBrokeragePlanSlice,
    CompareBrokeragePlanSlice,
  ] = [res.nubraPerLot, res.nubraPerOrder, res.otherBroker];
  const paises: readonly [number, number, number] = [
    slices[0].calculatedBrokeragePaise,
    slices[1].calculatedBrokeragePaise,
    slices[2].calculatedBrokeragePaise,
  ];
  const minPaise = Math.min(paises[0], paises[1], paises[2]);
  const atMin = ([0, 1, 2] as const).filter(
    (i) => slices[i].calculatedBrokeragePaise === minPaise,
  );

  if (atMin.length === 1) {
    const only = atMin[0];
    if (only !== undefined) return only;
  }

  const targetPaise = res.cheapestBrokeragePaise;
  const targetCode = res.cheapestBrokerCode.trim().toUpperCase();
  const apiHits = atMin.filter(
    (i) =>
      slices[i].calculatedBrokeragePaise === targetPaise &&
      slices[i].brokerCode.trim().toUpperCase() === targetCode,
  );
  if (apiHits.length === 1) {
    const only = apiHits[0];
    if (only !== undefined) return only;
  }

  return Math.min(...atMin) as 0 | 1 | 2;
}

export function buildCompareBrokerageViewModel(
  res: CompareBrokeragePlanResponse,
): CompareBrokeragePlanViewModel {
  const { nubraPerLot, nubraPerOrder, otherBroker } = res;

  const headers: [string, string, string] = [
    nubraPerLot.brokerCode,
    nubraPerOrder.brokerCode,
    otherBroker.brokerCode,
  ];

  const brokeragePlanRow: [string, string, string] = [
    nubraPerLot.actualBrokerageRule,
    nubraPerOrder.actualBrokerageRule,
    otherBroker.actualBrokerageRule,
  ];

  const brokeragePaidRow: [string, string, string] = [
    formatBrokeragePaise(nubraPerLot.calculatedBrokeragePaise),
    formatBrokeragePaise(nubraPerOrder.calculatedBrokeragePaise),
    formatBrokeragePaise(otherBroker.calculatedBrokeragePaise),
  ];

  return {
    headers,
    brokeragePlanRow,
    brokeragePaidRow,
    bestPlanColumnIndex: resolveCheapestColumnIndex(res),
    summaryMessage: res.aiSummary,
  };
}

/** Trader persona label from segment + trade cadence (client-side only). */
export function getTraderPersonaCopy(
  uiSegment: string,
  trades: number,
): TraderPersonaCopy {
  const seg = uiSegment.toLowerCase().trim();
  const t = Math.max(0, trades);

  if (seg === 'equity') {
    if (t <= 2) {
      return { badge: 'Passive Investor' };
    }
    return { badge: 'Active Equity Trader' };
  }

  if (seg === 'options' || seg === 'futures') {
    if (t <= 2) {
      return { badge: 'Derivatives Trader' };
    }
    if (t <= 10) {
      return { badge: 'Active F&O Trader' };
    }
    return { badge: 'High-Frequency F&O Trader' };
  }

  if (seg === 'eq_fo' || seg === 'equity_fo') {
    if (t <= 5) {
      return { badge: 'Hybrid Trader' };
    }
    return { badge: 'Power Trader' };
  }

  return { badge: 'Trader' };
}
