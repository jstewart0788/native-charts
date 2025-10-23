/**
 * Type definitions for Highcharts configuration
 * This file provides TypeScript types for common Highcharts options
 */

export interface ChartOptions {
  type?: 'line' | 'bar' | 'column' | 'area' | 'pie' | 'spline' | 'scatter' | 'bubble' | 'heatmap';
  backgroundColor?: string;
  animation?: boolean | AnimationOptions;
  renderTo?: string;
  [key: string]: any;
}

export interface AnimationOptions {
  duration?: number;
  easing?: string;
}

export interface TitleOptions {
  text?: string;
  align?: 'left' | 'center' | 'right';
  style?: {
    color?: string;
    fontSize?: string;
    fontWeight?: string;
    [key: string]: any;
  };
  [key: string]: any;
}

export interface AxisOptions {
  categories?: string[];
  title?: {
    text?: string;
    [key: string]: any;
  };
  min?: number;
  max?: number;
  type?: 'linear' | 'logarithmic' | 'datetime' | 'category';
  tickPixelInterval?: number;
  tickmarkPlacement?: 'on' | 'between';
  [key: string]: any;
}

export interface SeriesDataPoint {
  x?: number | string;
  y?: number;
  name?: string;
  color?: string;
  sliced?: boolean;
  selected?: boolean;
  [key: string]: any;
}

export interface SeriesOptions {
  name?: string;
  data: (number | SeriesDataPoint | null)[];
  type?: string;
  color?: string;
  colorByPoint?: boolean;
  [key: string]: any;
}

export interface TooltipOptions {
  enabled?: boolean;
  shared?: boolean;
  split?: boolean;
  headerFormat?: string;
  pointFormat?: string;
  footerFormat?: string;
  valueSuffix?: string;
  useHTML?: boolean;
  [key: string]: any;
}

export interface LegendOptions {
  enabled?: boolean;
  align?: 'left' | 'center' | 'right';
  verticalAlign?: 'top' | 'middle' | 'bottom';
  reversed?: boolean;
  [key: string]: any;
}

export interface PlotOptions {
  series?: {
    animation?: boolean | AnimationOptions;
    stacking?: 'normal' | 'percent';
    [key: string]: any;
  };
  line?: any;
  bar?: any;
  column?: any;
  area?: any;
  pie?: any;
  spline?: any;
  [key: string]: any;
}

export interface CreditsOptions {
  enabled?: boolean;
  text?: string;
  href?: string;
  [key: string]: any;
}

export interface ExportingOptions {
  enabled?: boolean;
  [key: string]: any;
}

export interface AccessibilityOptions {
  enabled?: boolean;
  point?: {
    valueSuffix?: string;
    [key: string]: any;
  };
  [key: string]: any;
}

export interface HighchartsConfig {
  chart?: ChartOptions;
  title?: TitleOptions;
  subtitle?: TitleOptions;
  xAxis?: AxisOptions | AxisOptions[];
  yAxis?: AxisOptions | AxisOptions[];
  series?: SeriesOptions[];
  tooltip?: TooltipOptions;
  legend?: LegendOptions;
  plotOptions?: PlotOptions;
  credits?: CreditsOptions;
  exporting?: ExportingOptions;
  accessibility?: AccessibilityOptions;
  [key: string]: any;
}

/**
 * Message types for WebView communication
 */
export type WebViewMessageType =
  | 'init'
  | 'updateData'
  | 'addPoint'
  | 'updateOptions'
  | 'ready'
  | 'chartCreated'
  | 'dataUpdated'
  | 'pointAdded'
  | 'error';

export interface WebViewMessage {
  type: WebViewMessageType;
  options?: HighchartsConfig;
  data?: any[][] | { seriesIndex: number; data: any[] };
  seriesIndex?: number;
  point?: SeriesDataPoint | number;
  shift?: boolean;
  success?: boolean;
  message?: string;
}

/**
 * Chart update data types
 */
export interface UpdateAllSeriesData {
  type: 'all';
  data: any[][];
}

export interface UpdateSingleSeriesData {
  type: 'single';
  seriesIndex: number;
  data: any[];
}

export type UpdateDataPayload = UpdateAllSeriesData | UpdateSingleSeriesData | any[][];
