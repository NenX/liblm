import { get } from 'lodash';
import { acData, bpdData, flData } from '../../data';
import {
  createFetusReference,
  FetusAxisConfig,
  FetusSeriesDefinition,
  FetusTextLabel,
} from '../shared/fetusChart';

export const FETUS_LAYOUT = {
  canvasId: 'fetus-canvas',
  width: 660,
  height: 710,
  baseLeft: 50,
  baseTop: 120,
  xStep: 10,
  yStep: 17,
  xCount: 56,
  yCount: 31,
};

export const FETUS_SERIES: FetusSeriesDefinition[] = [
  { key: 'bpd', label: 'BPD', reference: createFetusReference(bpdData) },
  { key: 'fl', label: 'FL', reference: createFetusReference(flData) },
  { key: 'ac', label: 'AC', scale: 10, reference: createFetusReference(acData) },
];

export const FETUS_Y_AXIS: FetusAxisConfig = {
  font: 'bold 12px normal',
  label: (i) => ((i * 2) % 10 === 0 ? String(i * 2) : null),
  lineWidth: (i) => ((i * 2) % 10 === 0 ? 2 : 1),
};

export const FETUS_X_AXIS: FetusAxisConfig = {
  font: 'bold 12px normal',
  label: (i) => (i % 5 === 0 ? String(i + 10) : null),
  labelOffsetY: 5,
  lineWidth: (i) => (i % 5 === 0 ? 2 : 1),
};

export const FETUS_LABELS: FetusTextLabel[] = [
  // BPD
  { text: '+2SD', yFactor: 4.2 },
  { text: 'Mean', yFactor: 8 },
  { text: '-2SD', yFactor: 11.5 },
  // FL
  { text: '+2SD', yFactor: 16.5 },
  { text: 'Mean', yFactor: 19 },
  { text: '-2SD', yFactor: 21.5 },
  // AC
  { text: '37', yFactor: 36.5 },
  { text: '34', yFactor: 38 },
  { text: '31', yFactor: 39.5 },
  // 分组名称
  { text: 'BPD', yFactor: 6, kind: 'group' },
  { text: 'FL', yFactor: 28, kind: 'group' },
  { text: 'AC', yFactor: 44, kind: 'group' },
];