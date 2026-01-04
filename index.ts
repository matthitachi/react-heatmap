/**
 * Heatmap Component Package
 * 
 * A flexible, customizable calendar heatmap component for React
 * Inspired by GitHub's contribution graph
 * 
 * @example
 * ```tsx
 * import { Heatmap } from '@/components/common/Heatmap';
 * 
 * function MyComponent() {
 *   return (
 *     <Heatmap
 *       values={[
 *         { date: '2024-01-01', count: 5 },
 *         { date: '2024-01-02', count: 12 }
 *       ]}
 *       startDate="2024-01-01"
 *       endDate="2024-12-31"
 *       showMonthLabels
 *       showWeekdayLabels
 *       showLegend
 *     />
 *   );
 * }
 * ```
 */

export { Heatmap, default } from './Heatmap';
export type {
  HeatmapValue,
  HeatmapProps,
  HeatmapClassNames,
  HeatmapStyles,
  ColorScale,
  TooltipFormatter,
  CellClickHandler,
  CellHoverHandler,
  ProcessedWeekData,
} from './types';

