import { AgChartTheme } from 'ag-charts-community';

/**
 * Chart colours and type, kept in step with the CSS tokens in src/styles.css
 * (canvas charts cannot read CSS custom properties).
 */

/** Brand turquoise (--dv-brand). */
export const BRAND = '#13c2c7';

/**
 * Categorical palette, in fixed order: series take slots 1, 2, 3, ... and never
 * cycle. Checked with the dataviz palette validator on white: lightness, chroma,
 * colour-blind and normal-vision separation all pass. Slots 1, 2, 4 and 5 are
 * under 3:1 against white, so charts using them keep visible labels or a table.
 */
export const CATEGORICAL = [
  BRAND,      // 1 turquoise
  '#f47230',  // 2 orange
  '#257de0',  // 3 blue
  '#f2a600',  // 4 yellow
  '#ee7fac',  // 5 magenta
  '#008a17',  // 6 green
  '#6a4ce2',  // 7 violet
  '#ec4647',  // 8 red
];

/** Neutral inks and lines (--dv-gray-*). */
export const INK = {
  text: '#1e293b',
  muted: '#64748b',
  axis: '#cbd5e1',
  grid: '#e2e8f0',
  surface: '#ffffff',
};

/**
 * Process start / end markers: reference lines, so they stay recessive slate
 * greys and the turquoise data leads. Start is solid and darker (--dv-gray-500);
 * end is dashed and lighter (--dv-gray-400).
 */
export const PROCESS_START = '#64748b';
export const PROCESS_END = '#94a3b8';

export const FONT = 'Inter, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';

const axis = {
  title: { fontFamily: FONT, fontSize: 12, fontWeight: 'normal' as const, color: INK.muted },
  label: { fontFamily: FONT, color: INK.muted },
  line: { color: INK.axis },
  tick: { color: INK.axis },
  gridStyle: [{ stroke: INK.grid, lineDash: [] }],
};

/** ag-charts theme: the palette above, the app font and recessive axes and grid. */
export const CHART_THEME: AgChartTheme = {
  baseTheme: 'ag-default',
  palette: { fills: CATEGORICAL, strokes: CATEGORICAL },
  overrides: {
    common: {
      title: { fontFamily: FONT, fontSize: 15, fontWeight: '600', color: INK.text },
      subtitle: { fontFamily: FONT, color: INK.muted },
      legend: { item: { label: { fontFamily: FONT, color: INK.muted } } },
    },
    cartesian: {
      // Value axes keep a light grid; category and time axes (the x-axes here) drop theirs.
      axes: {
        number: axis,
        log: axis,
        category: { ...axis, gridStyle: [{ stroke: 'transparent', lineDash: [] }] },
        time: { ...axis, gridStyle: [{ stroke: 'transparent', lineDash: [] }] },
      },
    },
    pie: {
      series: {
        // A white gap between sectors.
        strokes: [INK.surface],
        strokeWidth: 2,
        sectorLabel: { fontFamily: FONT, color: INK.text },
        // Small rings name their slices in the legend, not in callouts.
        calloutLabel: { enabled: false, fontFamily: FONT, color: INK.text },
        calloutLine: { colors: [INK.axis] },
      },
      legend: { enabled: true, position: 'bottom', item: { marker: { shape: 'circle', size: 10 }, label: { fontFamily: FONT, fontSize: 12, color: INK.muted } } },
    },
  },
};
