import type { CompareBrokerageSegment } from './types.js';

/** Path only; prepend your API base in the app when using raw `fetch`. */
export const COMPARE_BROKERAGE_PLAN_API_PATH =
  '/orders/v2/compare_brokerage_plan' as const;

export const BROKERAGE_MIN_TRADES = 1;
export const BROKERAGE_MAX_TRADES = 999;

export const BROKERAGE_DEFAULT_TRADES_PER_DAY = 12;
export const BROKERAGE_DEFAULT_SEGMENT = 'options';
export const BROKERAGE_DEFAULT_BROKER = 'dhan';

/** UI segment keys aligned with `BROKERAGE_SEGMENT_OPTIONS` `value`. */
export type UiSegmentKey = 'equity' | 'options' | 'futures';

export type UiBrokerKey = 'zerodha' | 'dhan' | 'sahi' | 'angel one';

export const BROKERAGE_SEGMENT_TO_API: Record<
  UiSegmentKey,
  CompareBrokerageSegment
> = {
  equity: 'STOCK',
  options: 'OPT',
  futures: 'FUT',
};

export const BROKERAGE_UI_BROKER_TO_API: Record<string, string> = {
  zerodha: 'ZERODHA',
  dhan: 'DHAN',
  sahi: 'SAHI',
  'angel one': 'ANGELONE',
};

export type BrokerageDropdownOption = {
  label: string;
  value: string;
};

export const BROKERAGE_SEGMENT_OPTIONS: BrokerageDropdownOption[] = [
  { label: 'Futures', value: 'futures' },
  { label: 'Options', value: 'options' },
  { label: 'Equity intraday', value: 'equity' },
];

export const BROKERAGE_BROKER_OPTIONS: BrokerageDropdownOption[] = [
  { label: 'Dhan', value: 'dhan' },
  { label: 'Angel One', value: 'angel one' },
  { label: 'Sahi', value: 'sahi' },
  { label: 'Zerodha', value: 'zerodha' },
];
