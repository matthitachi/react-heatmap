import { CSSProperties, MouseEvent } from 'react';

/**
 * Data point for a single day in the heatmap
 */
export interface HeatmapValue {
  /** Date in ISO format (YYYY-MM-DD) */
  date: string;
  /** Activity count for this date */
  count: number;
}

/**
 * Color scale configuration
 * Maps threshold values to colors
 */
export interface ColorScale {
  [threshold: number]: string;
}

/**
 * Custom class names for heatmap elements
 */
export interface HeatmapClassNames {
  container?: string;
  wrapper?: string;
  heatmap?: string;
  monthLabels?: string;
  monthLabel?: string;
  weekdayLabels?: string;
  weekdayLabel?: string;
  grid?: string;
  week?: string;
  cell?: string;
  cellEmpty?: string;
  cellActive?: string;
  tooltip?: string;
  legend?: string;
  legendColors?: string;
  legendBox?: string;
  emptyState?: string;
}

/**
 * Custom inline styles for heatmap elements
 */
export interface HeatmapStyles {
  container?: CSSProperties;
  wrapper?: CSSProperties;
  heatmap?: CSSProperties;
  monthLabels?: CSSProperties;
  monthLabel?: CSSProperties;
  weekdayLabels?: CSSProperties;
  weekdayLabel?: CSSProperties;
  grid?: CSSProperties;
  week?: CSSProperties;
  cell?: CSSProperties;
  tooltip?: CSSProperties;
  legend?: CSSProperties;
  emptyState?: CSSProperties;
}

/**
 * Tooltip formatter function
 */
export type TooltipFormatter = (value: HeatmapValue) => string;

/**
 * Cell click handler
 */
export type CellClickHandler = (value: HeatmapValue, event: MouseEvent<HTMLDivElement>) => void;

/**
 * Cell hover handlers
 */
export type CellHoverHandler = (value: HeatmapValue | null, event: MouseEvent<HTMLDivElement>) => void;

/**
 * Main props for the Heatmap component
 */
export interface HeatmapProps {
  // Data props
  /** Array of data points with date and count */
  values: HeatmapValue[];
  /** Start date for the heatmap (ISO format YYYY-MM-DD) */
  startDate: string;
  /** End date for the heatmap (ISO format YYYY-MM-DD) */
  endDate: string;

  // Display options
  /** Show month labels at top or bottom (default: true) */
  showMonthLabels?: boolean;
  /** Show weekday labels on the left (default: true) */
  showWeekdayLabels?: boolean;
  /** Position of month labels (default: 'top') */
  monthPlacement?: 'top' | 'bottom';
  /** Starting day of the week: 0 (Sunday) to 6 (Saturday) (default: 0) */
  weekStart?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
  /** Show legend (default: true) */
  showLegend?: boolean;
  /** Custom empty state message */
  emptyMessage?: string;

  // Sizing props
  /** Size of each cell in pixels (default: 12) */
  cellSize?: number;
  /** Gap between cells in pixels (default: 3) */
  cellGap?: number;
  /** Border radius for cells in pixels (default: 2) */
  cellRadius?: number;

  // Color props
  /** Color scale with thresholds (default: GitHub-style greens) */
  colorScale?: ColorScale;
  /** Theme mode (default: 'light') */
  surface?: 'light' | 'dark';

  // Styling props
  /** Custom class name for the container */
  className?: string;
  /** Custom class names for individual elements */
  classNames?: HeatmapClassNames;
  /** Inline styles for the container */
  style?: CSSProperties;
  /** Inline styles for individual elements */
  styles?: HeatmapStyles;

  // Interaction props
  /** Custom tooltip formatter function */
  tooltipFormatter?: TooltipFormatter;
  /** Click handler for cells */
  onClick?: CellClickHandler;
  /** Mouse enter handler for cells */
  onMouseOver?: CellHoverHandler;
  /** Mouse leave handler for cells */
  onMouseLeave?: CellHoverHandler;

  // Labels
  /** Custom month labels (default: ['Jan', 'Feb', ...]) */
  monthLabels?: string[];
  /** Custom weekday labels (default: ['Sun', 'Mon', ...]) */
  weekdayLabels?: string[];
}

/**
 * Internal processed data structure
 */
export interface ProcessedWeekData {
  date: Date;
  count: number;
  dateStr: string;
}

