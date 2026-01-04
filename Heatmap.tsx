import React, { useMemo, useState } from 'react';
import {
  HeatmapProps,
  HeatmapValue,
  ProcessedWeekData,
  ColorScale,
} from './types';
import styles from './styles.module.scss';

// Default color scale (GitHub-style greens)
const DEFAULT_COLOR_SCALE: ColorScale = {
  0: '#ebedf0',
  2: '#9be9a8',
  5: '#40c463',
  10: '#30a14e',
  20: '#216e39',
};

const DEFAULT_MONTH_LABELS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DEFAULT_WEEKDAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

/**
 * Heatmap - A flexible, customizable calendar heatmap component
 *
 * @example
 * ```tsx
 * <Heatmap
 *   values={[{ date: '2024-01-01', count: 5 }, { date: '2024-01-02', count: 12 }]}
 *   startDate="2024-01-01"
 *   endDate="2024-12-31"
 *   showMonthLabels
 *   showWeekdayLabels
 * />
 * ```
 */
export const Heatmap: React.FC<HeatmapProps> = ({
  values,
  startDate,
  endDate,
  showMonthLabels = true,
  showWeekdayLabels = true,
  monthPlacement = 'top',
  weekStart = 0,
  showLegend = true,
  emptyMessage = 'No data available for the selected period.',
  cellSize = 12,
  cellGap = 3,
  cellRadius = 2,
  colorScale = DEFAULT_COLOR_SCALE,
  surface = 'light',
  className,
  classNames = {},
  style,
  styles: customStyles = {},
  tooltipFormatter,
  onClick,
  onMouseOver,
  onMouseLeave,
  monthLabels = DEFAULT_MONTH_LABELS,
  weekdayLabels = DEFAULT_WEEKDAY_LABELS,
}) => {
  const [hoveredCell, setHoveredCell] = useState<{
    value: HeatmapValue;
    x: number;
    y: number;
  } | null>(null);

  // Get color based on count and color scale
  const getColor = (count: number, maxCount: number): string => {
    if (count === 0) return colorScale[0] || DEFAULT_COLOR_SCALE[0];

    const thresholds = Object.keys(colorScale)
      .map(Number)
      .sort((a, b) => b - a);

    for (const threshold of thresholds) {
      if (count >= threshold) {
        return colorScale[threshold];
      }
    }

    return colorScale[0] || DEFAULT_COLOR_SCALE[0];
  };

  // Process data into weeks
  const { weeks, maxCount } = useMemo(() => {
    if (!values || values.length === 0) {
      return { weeks: [], maxCount: 0 };
    }

    // Find max count for color scaling
    const max = Math.max(...values.map((v) => v.count));

    // Create a map of dates to counts
    const dateMap = new Map(values.map((v) => [v.date, v.count]));

    // Parse start and end dates
    const minDate = new Date(startDate);
    const maxDate = new Date(endDate);

    // Adjust to week boundaries based on weekStart
    const startWeekDate = new Date(minDate);
    const dayOffset = (startWeekDate.getDay() - weekStart + 7) % 7;
    startWeekDate.setDate(startWeekDate.getDate() - dayOffset);

    const endWeekDate = new Date(maxDate);
    const endDayOffset = (6 - (endWeekDate.getDay() - weekStart + 7) % 7);
    endWeekDate.setDate(endWeekDate.getDate() + endDayOffset);

    // Generate all weeks
    const weeksData: ProcessedWeekData[][] = [];
    let currentWeek: ProcessedWeekData[] = [];
    const currentDate = new Date(startWeekDate);

    while (currentDate <= endWeekDate) {
      const dateStr = currentDate.toISOString().split('T')[0];
      const mapValue = dateMap.get(dateStr);
      const count: number = typeof mapValue === 'number' ? mapValue : 0;

      currentWeek.push({
        date: new Date(currentDate),
        count,
        dateStr,
      });

      if (currentWeek.length === 7) {
        weeksData.push(currentWeek);
        currentWeek = [];
      }

      currentDate.setDate(currentDate.getDate() + 1);
    }

    if (currentWeek.length > 0) {
      weeksData.push(currentWeek);
    }

    return { weeks: weeksData, maxCount: max };
  }, [values, startDate, endDate, weekStart]);

  // Calculate month positions for labels
  const monthPositions = useMemo(() => {
    const positions: { month: string; left: number }[] = [];
    let lastMonth = -1;

    weeks.forEach((week, weekIndex) => {
      const firstDay = week[0];
      const month = firstDay.date.getMonth();

      if (month !== lastMonth) {
        // Skip the first month label if it's a partial week at the beginning
        if (weekIndex === 0) {
          const daysInCurrentMonth = week.filter((day) => day.date.getMonth() === month).length;
          if (daysInCurrentMonth < 4) {
            lastMonth = month;
            return;
          }
        }

        positions.push({
          month: monthLabels[month],
          left: weekIndex * (cellSize + cellGap),
        });
        lastMonth = month;
      }
    });

    return positions;
  }, [weeks, monthLabels, cellSize, cellGap]);


  // Default tooltip formatter
  const defaultTooltipFormatter = (value: HeatmapValue): string => {
    const count = value.count;
    const label = count === 1 ? 'activity' : 'activities';
    return `${count} ${label} on ${value.date}`;
  };

  const formatTooltip = tooltipFormatter || defaultTooltipFormatter;

  // Handle cell interactions
  const handleCellMouseEnter = (day: ProcessedWeekData, event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const value: HeatmapValue = { date: day.dateStr, count: day.count };

    setHoveredCell({
      value,
      x: rect.left + rect.width / 2,
      y: rect.top,
    });

    if (onMouseOver) {
      onMouseOver(value, event);
    }
  };

  const handleCellMouseLeave = (day: ProcessedWeekData, event: React.MouseEvent<HTMLDivElement>) => {
    setHoveredCell(null);

    if (onMouseLeave) {
      const value: HeatmapValue = { date: day.dateStr, count: day.count };
      onMouseLeave(null, event);
    }
  };

  const handleCellClick = (day: ProcessedWeekData, event: React.MouseEvent<HTMLDivElement>) => {
    if (onClick) {
      const value: HeatmapValue = { date: day.dateStr, count: day.count };
      onClick(value, event);
    }
  };

  // Empty state
  if (!values || values.length === 0) {
    return (
      <div
        className={`${styles.heatmapEmptyState} ${styles[surface]} ${classNames.emptyState || ''} ${className || ''}`}
        style={{ ...customStyles.emptyState, ...style }}
      >
        <p>{emptyMessage}</p>
      </div>
    );
  }

  // Get color scale values for legend
  const colorScaleValues = Object.keys(colorScale)
    .map(Number)
    .sort((a, b) => a - b);

  const legendColors = colorScaleValues.map((threshold) => colorScale[threshold]);

  return (
    <div
      className={`${styles.heatmapContainer} ${styles[surface]} ${classNames.container || ''} ${className || ''}`}
      style={{ ...customStyles.container, ...style }}
    >
      <div
        className={`${styles.heatmapWrapper} ${classNames.wrapper || ''}`}
        style={customStyles.wrapper}
      >
        <div
          className={`${styles.heatmap} ${classNames.heatmap || ''}`}
          style={{
            paddingTop: showMonthLabels && monthPlacement === 'top' ? 20 : 0,
            paddingBottom: showMonthLabels && monthPlacement === 'bottom' ? 20 : 0,
            ...customStyles.heatmap,
          }}
        >
          {/* Month labels */}
          {showMonthLabels && (
            <div
              className={`${styles.monthLabels} ${styles[`monthLabels-${monthPlacement}`]} ${classNames.monthLabels || ''}`}
              style={{
                [monthPlacement]: 0,
                left: showWeekdayLabels ? 50 : 0,
                ...customStyles.monthLabels,
              }}
            >
              {monthPositions.map((pos, index) => (
                <div
                  key={index}
                  className={`${styles.monthLabel} ${classNames.monthLabel || ''}`}
                  style={{ left: pos.left, ...customStyles.monthLabel }}
                >
                  {pos.month}
                </div>
              ))}
            </div>
          )}

          {/* Weekday labels */}
          {showWeekdayLabels && (
            <div
              className={`${styles.weekdayLabels} ${classNames.weekdayLabels || ''}`}
              style={customStyles.weekdayLabels}
            >
              {weekdayLabels.map((day, i) => {
                // Adjust index based on weekStart
                const adjustedIndex = (i + weekStart) % 7;
                return (
                  <div
                    key={day}
                    className={`${styles.weekdayLabel} ${classNames.weekdayLabel || ''}`}
                    style={{
                      height: cellSize,
                      lineHeight: `${cellSize}px`,
                      ...customStyles.weekdayLabel,
                    }}
                  >
                    {i % 2 === 1 ? weekdayLabels[adjustedIndex] : ''}
                  </div>
                );
              })}
            </div>
          )}

          {/* Heatmap grid */}
          <div
            className={`${styles.grid} ${classNames.grid || ''}`}
            style={{ gap: cellGap, ...customStyles.grid }}
          >
            {weeks.map((week, weekIndex) => (
              <div
                key={weekIndex}
                className={`${styles.week} ${classNames.week || ''}`}
                style={{ gap: cellGap, ...customStyles.week }}
              >
                {week.map((day, dayIndex) => {
                  const color = getColor(day.count, maxCount);
                  const isActive = day.count > 0;

                  return (
                    <div
                      key={`${weekIndex}-${dayIndex}`}
                      className={`${styles.cell} ${isActive ? styles.cellActive : styles.cellEmpty} ${
                        classNames.cell || ''
                      } ${isActive ? classNames.cellActive || '' : classNames.cellEmpty || ''}`}
                      style={{
                        backgroundColor: color,
                        width: cellSize,
                        height: cellSize,
                        borderRadius: cellRadius,
                        marginBottom: cellGap,
                        cursor: onClick ? 'pointer' : 'default',
                        ...customStyles.cell,
                      }}
                      onMouseEnter={(e) => handleCellMouseEnter(day, e)}
                      onMouseLeave={(e) => handleCellMouseLeave(day, e)}
                      onClick={(e) => handleCellClick(day, e)}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tooltip */}
      {hoveredCell && (
        <div
          className={`${styles.tooltip} ${classNames.tooltip || ''}`}
          style={{
            left: hoveredCell.x,
            top: hoveredCell.y - 10,
            ...customStyles.tooltip,
          }}
        >
          {formatTooltip(hoveredCell.value)}
        </div>
      )}

      {/* Legend */}
      {showLegend && (
        <div
          className={`${styles.legend} ${classNames.legend || ''}`}
          style={customStyles.legend}
        >
          <span>Less</span>
          <div className={`${styles.legendColors} ${classNames.legendColors || ''}`}>
            {legendColors.map((color, index) => (
              <span
                key={index}
                className={`${styles.legendBox} ${classNames.legendBox || ''}`}
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
          <span>More</span>
        </div>
      )}
    </div>
  );
};

export default Heatmap;


