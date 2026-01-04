/**
 * Example usage of the Heatmap component
 * This file demonstrates various configurations and use cases
 */

import React from 'react';
import { Heatmap } from './index';
import type { HeatmapValue } from './types';

// Generate sample data
const generateSampleData = (yearsBack: number = 1): HeatmapValue[] => {
  const data: HeatmapValue[] = [];
  const today = new Date();
  const startDate = new Date();
  startDate.setFullYear(today.getFullYear() - yearsBack);

  let currentDate = new Date(startDate);

  while (currentDate <= today) {
    const dateStr = currentDate.toISOString().split('T')[0];
    const dayOfWeek = currentDate.getDay();
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;

    // Generate realistic activity patterns
    const baseActivity = isWeekend ? 5 : 15;
    const variance = isWeekend ? 8 : 20;
    const isHighActivityDay = Math.random() > 0.85;
    const count = isHighActivityDay
      ? Math.floor(Math.random() * 30) + 20
      : Math.floor(Math.random() * variance) + baseActivity;
    const finalCount = Math.random() > 0.15 ? count : 0;

    data.push({ date: dateStr, count: finalCount });
    currentDate.setDate(currentDate.getDate() + 1);
  }

  return data;
};

export const HeatmapExamples: React.FC = () => {
  const data = generateSampleData(1);
  const today = new Date();
  const oneYearAgo = new Date();
  oneYearAgo.setFullYear(today.getFullYear() - 1);

  return (
    <div style={{ padding: '40px', backgroundColor: '#f5f5f5' }}>
      <h1>Heatmap Component Examples</h1>

      {/* Example 1: Basic Usage */}
      <section style={{ marginBottom: '40px', backgroundColor: 'white', padding: '20px', borderRadius: '8px' }}>
        <h2>1. Basic Usage</h2>
        <Heatmap
          values={data}
          startDate={oneYearAgo.toISOString().split('T')[0]}
          endDate={today.toISOString().split('T')[0]}
        />
      </section>

      {/* Example 2: Dark Mode */}
      <section style={{ marginBottom: '40px', backgroundColor: '#1a1a2e', padding: '20px', borderRadius: '8px' }}>
        <h2 style={{ color: 'white' }}>2. Dark Mode</h2>
        <Heatmap
          values={data}
          startDate={oneYearAgo.toISOString().split('T')[0]}
          endDate={today.toISOString().split('T')[0]}
          surface="dark"
        />
      </section>

      {/* Example 3: Custom Colors */}
      <section style={{ marginBottom: '40px', backgroundColor: 'white', padding: '20px', borderRadius: '8px' }}>
        <h2>3. Custom Color Scale (Blue Theme)</h2>
        <Heatmap
          values={data}
          startDate={oneYearAgo.toISOString().split('T')[0]}
          endDate={today.toISOString().split('T')[0]}
          colorScale={{
            0: '#ebedf0',
            2: '#c0ddf9',
            5: '#73b3f3',
            10: '#3886e1',
            20: '#17459e',
          }}
        />
      </section>

      {/* Example 4: Week Starting Monday */}
      <section style={{ marginBottom: '40px', backgroundColor: 'white', padding: '20px', borderRadius: '8px' }}>
        <h2>4. Week Starting on Monday</h2>
        <Heatmap
          values={data}
          startDate={oneYearAgo.toISOString().split('T')[0]}
          endDate={today.toISOString().split('T')[0]}
          weekStart={1}
          weekdayLabels={['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']}
        />
      </section>

      {/* Example 5: Custom Tooltip */}
      <section style={{ marginBottom: '40px', backgroundColor: 'white', padding: '20px', borderRadius: '8px' }}>
        <h2>5. Custom Tooltip Formatter</h2>
        <Heatmap
          values={data}
          startDate={oneYearAgo.toISOString().split('T')[0]}
          endDate={today.toISOString().split('T')[0]}
          tooltipFormatter={(value) => {
            const date = new Date(value.date);
            const formattedDate = date.toLocaleDateString('en-US', {
              weekday: 'short',
              month: 'short',
              day: 'numeric',
            });
            return `${formattedDate}: ${value.count} contributions`;
          }}
        />
      </section>

      {/* Example 6: With Click Handler */}
      <section style={{ marginBottom: '40px', backgroundColor: 'white', padding: '20px', borderRadius: '8px' }}>
        <h2>6. Interactive (Click to Log)</h2>
        <Heatmap
          values={data}
          startDate={oneYearAgo.toISOString().split('T')[0]}
          endDate={today.toISOString().split('T')[0]}
          onClick={(value) => {
            console.log(`Clicked: ${value.date} - ${value.count} activities`);
            alert(`${value.date}: ${value.count} activities`);
          }}
        />
      </section>

      {/* Example 7: Minimal (No Labels) */}
      <section style={{ marginBottom: '40px', backgroundColor: 'white', padding: '20px', borderRadius: '8px' }}>
        <h2>7. Minimal (No Labels or Legend)</h2>
        <Heatmap
          values={data}
          startDate={oneYearAgo.toISOString().split('T')[0]}
          endDate={today.toISOString().split('T')[0]}
          showMonthLabels={false}
          showWeekdayLabels={false}
          showLegend={false}
        />
      </section>

      {/* Example 8: Custom Sizing */}
      <section style={{ marginBottom: '40px', backgroundColor: 'white', padding: '20px', borderRadius: '8px' }}>
        <h2>8. Custom Cell Size and Spacing</h2>
        <Heatmap
          values={data}
          startDate={oneYearAgo.toISOString().split('T')[0]}
          endDate={today.toISOString().split('T')[0]}
          cellSize={16}
          cellGap={4}
          cellRadius={4}
        />
      </section>
    </div>
  );
};

export default HeatmapExamples;

