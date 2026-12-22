import { THEME } from '@lm_fe/provoke';
import { get } from 'lodash';
import { get_abnormal_color, get_fetus_color, get_line_color, get_text_color } from 'src/curve/utils';
import { fundalHeightData } from '../../data';
import { judgeAreas } from '../../func';
import {
  drawCanvasHeader,
  drawCurveLine,
  drawGrid,
  drawReferenceLines,
  prepareCanvas,
} from '../shared/canvas';
import { normalizeFundalHeightItems } from '../shared/data';

export interface PregnogramChartOptions {
  theme: THEME;
  headerInfo?: any;
  items?: any[];
  imageRef?: React.MutableRefObject<any>;
  onLoad?: () => void;
}

export function drawPregnogramChart({
  theme,
  headerInfo,
  items,
  imageRef,
  onLoad,
}: PregnogramChartOptions) {
  const points = normalizeFundalHeightItems(items);
  const unusualColor =
    points.length > 0 && judgeAreas(points[points.length - 1], (fundalHeightData as any).lineArea)
      ? get_fetus_color(theme, 0)
      : get_abnormal_color(theme);

  const width = 700;
  const height = 710;
  const baseLeft = 60;
  const baseTop = 190;
  const xStep = 16;
  const yStep = 20;
  const xCount = 31;
  const yCount = 28;

  const prepared = prepareCanvas('pregnogram-canvas', theme, width, height);
  if (!prepared) return;
  const { canvas, ctx } = prepared;
  const lineColor = get_line_color(theme);
  const fontColor = get_text_color(theme);

  drawCanvasHeader({
    ctx,
    headerInfo,
    width,
    baseTop,
    headerOffset: -120,
    title: '宫高图',
    titleOffset: -80,
    fontColor,
  });

  drawGrid({
    ctx,
    xCount,
    yCount,
    xStep,
    yStep,
    baseLeft,
    baseTop,
    lineColor,
    fontColor,
    yAxis: {
      font: 'bold 12px consolas',
      label: (i) => (i % 2 !== 0 ? String(i + 12) : null),
    },
    xAxis: {
      font: 'bold 12px consolas',
      label: (i) => (i % 2 !== 0 ? String(i + 15) : null),
    },
    yAxisTitle: { text: '宫高(cm)' },
    xAxisTitle: { text: '孕周(周)' },
  });

  const origin: [number, number] = [baseLeft, baseTop + (xCount - 1) * xStep];
  const steps: [number, number] = [yStep, xStep];

  drawCurveLine({
    ctx,
    origin,
    steps,
    data: points,
    color: unusualColor,
    lineDash: [],
    lineWidth: 2,
    showPoints: true,
    pointColor: unusualColor,
  });

  const solidLines = [
    get(fundalHeightData, 'topSolidLine'),
    get(fundalHeightData, 'bottomSolidLine'),
  ];
  drawReferenceLines(ctx, origin, steps, solidLines, { showPoints: true });

  const dashLines = [
    get(fundalHeightData, 'topDashLine'),
    get(fundalHeightData, 'bottomDashLine'),
  ];
  drawReferenceLines(ctx, origin, steps, dashLines, { showPoints: true, dashed: true });

  if (imageRef) {
    imageRef.current = canvas.toDataURL('image/jpg');
  }
  onLoad?.();
}