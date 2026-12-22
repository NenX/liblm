import { THEME } from '@lm_fe/provoke';
import { get_abnormal_color, get_fetus_color, get_line_color, get_text_color } from 'src/curve/utils';
import { bmiData1, bmiData2, bmiData3, bmiData4 } from '../../data';
import { judgeAreas, TPoint } from '../../func';
import {
  drawCanvasHeader,
  drawCurveLine,
  drawGrid,
  drawReferenceLines,
  prepareCanvas,
} from '../shared/canvas';
import { normalizeBmiItems } from '../shared/data';

export interface BmiProfile {
  bmiIntro: string;
  bmiBottomLine: TPoint[];
  bmiTopLine: TPoint[];
  bmiLinesPoints: TPoint[];
}

export interface BmiRecord {
  preBmi?: any;
  weight?: any;
  items?: any[];
}

export interface BmiChartOptions {
  record: BmiRecord;
  theme: THEME;
  headerInfo?: any;
  imageRef?: React.MutableRefObject<any>;
  onLoad?: () => void;
}

/** 根据孕前 BMI 选择体重增长参考区间 */
export function getBmiProfile(preBmi: any): BmiProfile {
  const value = Number(preBmi);
  if (value < 18.5) return bmiData1;
  if (value < 25) return bmiData2;
  if (value < 30) return bmiData3;
  if (value >= 30) return bmiData4;
  return bmiData1;
}

export function drawBmiChart({ record, theme, headerInfo, imageRef, onLoad }: BmiChartOptions) {
  const profile = getBmiProfile(record.preBmi);
  const points = normalizeBmiItems(record.items, record.weight);
  const unusualColor =
    points.length > 0 && judgeAreas(points[points.length - 1], profile.bmiLinesPoints)
      ? get_fetus_color(theme, 0)
      : get_abnormal_color(theme);

  const width = 730;
  const height = 710;
  const baseLeft = 60;
  const baseTop = 190;
  const xStep = 30;
  const yStep = 15;
  const xCount = 17;
  const yCount = 42;

  const prepared = prepareCanvas('bmi-canvas', theme, width, height);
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
    title: 'BMI孕期体重管理曲线',
    titleOffset: -80,
    fontColor,
  });

  ctx.fillStyle = '#52aaff';
  ctx.font = 'normal 12px normal';
  ctx.textAlign = 'center';
  ctx.fillText(`孕前BMI: ${record.preBmi} kg/㎡`, canvas.width / 2, baseTop - 50);
  ctx.fillText(profile.bmiIntro, canvas.width / 2, baseTop - 30);
  ctx.fillStyle = fontColor;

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
      label: (i) => String(i * 2 - 8),
    },
    xAxis: {
      font: 'bold 12px consolas',
      label: (i) => (i % 2 === 0 ? String(i) : null),
      labelOffsetY: -15,
    },
    yAxisTitle: { text: '体重增长(kg)' },
    xAxisTitle: { text: '孕周(周)' },
  });

  const origin: [number, number] = [baseLeft, baseTop + (xCount - 5) * xStep];
  const steps: [number, number] = [yStep, xStep / 2];

  drawReferenceLines(ctx, origin, steps, [profile.bmiBottomLine, profile.bmiTopLine], {
    showPoints: true,
    dashed: true,
  });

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

  if (imageRef) {
    imageRef.current = canvas.toDataURL('image/jpg');
  }
  onLoad?.();
}