import {
  createFetusReference,
  FetusSeriesDefinition,
  FetusTextLabel,
} from '../shared/fetusChart';
import { acData, bpdData, efwData, flData, hcData, hlData } from './data';

export type NichdCurveKey = 'bpd' | 'hc' | 'efw';

export interface NichdCurveDefinition {
  key: NichdCurveKey;
  optionLabel: string;
  xStep: number;
  xCount: number;
  yAxisLabel: (index: number) => string | null;
  labels: FetusTextLabel[];
  series: FetusSeriesDefinition[];
  referenceOrder?: string[];
}

export const NICHD_BASE_LAYOUT = {
  canvasId: 'fetus-canvas',
  width: 660,
  height: 710,
  baseLeft: 50,
  baseTop: 120,
  yStep: 17,
  yCount: 31,
};

const bpdLabels: FetusTextLabel[] = [
  { text: '90th', yFactor: 6 },
  { text: '50th', yFactor: 8.5 },
  { text: '10th', yFactor: 11.5 },
  { text: '90th', yFactor: 16.5 },
  { text: '50th', yFactor: 19 },
  { text: '10th', yFactor: 21.5 },
  { text: '90th', yFactor: 36 },
  { text: '50th', yFactor: 37.5 },
  { text: '10th', yFactor: 39 },
  { text: 'BPD', yFactor: 6, kind: 'group' },
  { text: 'FL', yFactor: 28, kind: 'group' },
  { text: 'AC', yFactor: 44, kind: 'group' },
];

const hcLabels: FetusTextLabel[] = [
  { text: '90th', yFactor: 1.5 },
  { text: '50th', yFactor: 3.5 },
  { text: '10th', yFactor: 6 },
  { text: '90th', yFactor: 17.5 },
  { text: '50th', yFactor: 18.5 },
  { text: '10th', yFactor: 19.5 },
  { text: 'HL', yFactor: 2, kind: 'group' },
  { text: 'HC', yFactor: 22, kind: 'group' },
];

const efwLabels: FetusTextLabel[] = [
  { text: '90th', yFactor: 4.5 },
  { text: '50th', yFactor: 10.5 },
  { text: '10th', yFactor: 16.5 },
  { text: 'EFW', yFactor: 6, kind: 'group' },
];

const standardYAxisLabel = (index: number) =>
  (index * 2) % 10 === 0 ? String(index * 2) : null;

export const NICHD_CURVES: Record<NichdCurveKey, NichdCurveDefinition> = {
  bpd: {
    key: 'bpd',
    optionLabel: 'BPD,FL,AC',
    xStep: 10,
    xCount: 56,
    yAxisLabel: standardYAxisLabel,
    labels: bpdLabels,
    series: [
      { key: 'bpd', label: 'BPD', reference: createFetusReference(bpdData) },
      { key: 'fl', label: 'FL', reference: createFetusReference(flData) },
      { key: 'ac', label: 'AC', scale: 10, reference: createFetusReference(acData) },
    ],
  },
  hc: {
    key: 'hc',
    optionLabel: 'HC,HL',
    xStep: 15.56,
    xCount: 36,
    yAxisLabel: standardYAxisLabel,
    labels: hcLabels,
    // 数据线先画 HL 再画 HC，参考线顺序为 HC、HL，保持原有视觉层级
    referenceOrder: ['hc', 'hl'],
    series: [
      { key: 'hl', label: 'HL', reference: createFetusReference(hlData) },
      { key: 'hc', label: 'HC', scale: 10, reference: createFetusReference(hcData) },
    ],
  },
  efw: {
    key: 'efw',
    optionLabel: 'EFW',
    xStep: 12.17,
    xCount: 46,
    yAxisLabel: (index) => ((index * 2) % 10 === 0 ? String(index * 100) : null),
    labels: efwLabels,
    series: [
      { key: 'efw', label: 'EFW', scale: 50, reference: createFetusReference(efwData) },
    ],
  },
};

export const NICHD_CURVE_OPTIONS = (
  Object.keys(NICHD_CURVES) as NichdCurveKey[]
).map((key) => ({
  label: NICHD_CURVES[key].optionLabel,
  value: key,
}));

export const NICHD_X_AXIS = {
  font: 'bold 12px normal',
  label: (i: number) => (i % 5 === 0 ? String(i + 10) : null),
  labelOffsetY: 5,
  lineWidth: () => 1,
};

export const NICHD_Y_AXIS_FONT = 'bold 12px normal';