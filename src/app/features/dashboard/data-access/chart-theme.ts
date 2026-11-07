import { Signal, computed, inject } from '@angular/core';
import { ThemeService } from '../../../core/services/theme.service';

export interface ChartPalette {
  readonly text: string;
  readonly mutedText: string;
  readonly grid: string;
  readonly income: string;
  readonly expense: string;
  readonly surface: string;
}

/** Mirrors the CSS tokens in `styles.scss` (canvas cannot read `light-dark()`). */
const LIGHT: ChartPalette = {
  text: '#171717',
  mutedText: '#737373',
  grid: 'rgba(23, 23, 23, 0.08)',
  income: '#14804a',
  expense: '#c4314b',
  surface: '#ffffff',
};

const DARK: ChartPalette = {
  text: '#ededed',
  mutedText: '#85858b',
  grid: 'rgba(237, 237, 237, 0.08)',
  income: '#5ed69a',
  expense: '#ff8fa3',
  surface: '#19191b',
};

/** Chart colors that follow the current theme. Must run in an injection context. */
export function injectChartPalette(): Signal<ChartPalette> {
  const theme = inject(ThemeService);
  return computed(() => (theme.isDark() ? DARK : LIGHT));
}

export const CHART_FONT = { family: 'Inter, Roboto, system-ui, sans-serif', size: 12 };
/** Axis ticks are figures, so they use the ledger mono like every amount on screen. */
export const CHART_MONO_FONT = { family: "'IBM Plex Mono', ui-monospace, monospace", size: 12 };
