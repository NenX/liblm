import { THEME } from '@lm_fe/provoke';
import { get } from 'lodash';
import { get_abnormal_color, get_fetus_color, get_line_color, get_text_color } from 'src/curve/utils';
import { judgeAreas, TPoint } from '../../func';
import {
  drawCanvasHeader,
  drawCurveLine,
  drawGrid,
  drawReferenceLines,
  prepareCanvas,
} from './canvas';
import { buildFetusSeries } from './data';
import { CanvasHitPoint, CurvePoint } from './types';

export interface FetusReferenceData {
  bottomLine: TPoint[];
  middleLine: TPoint[];
  topLine: TPoint[];
  lineArea: TPoint[];
}

export interface FetusSeriesDefinition {
  key: string;
  label: string;
  /** y 轴缩放系数，默认 1 */
  scale?: number;
  reference: FetusReferenceData;
}

export interface FetusAxisConfig {
  font: string;
  label: (index: number) => string | number | null | undefined;
  lineWidth?: (index: number) => number;
  labelOffsetY?: number;
}

export interface FetusTextLabel {
  text: string;
  yFactor: number;
  /** axis: 坐标轴旁标注；group: 曲线分组名称 */
  kind?: 'axis' | 'group';
}

export interface FetusChartOptions {
  canvasId: string;
  theme: THEME;
  headerInfo?: any;
  mlUltrasounds?: any[];
  width: number;
  height: number;
  baseLeft: number;
  baseTop: number;
  xStep: number;
  yStep: number;
  xCount: number;
  yCount: number;
  title?: string;
  series: FetusSeriesDefinition[];
  /** 参考线绘制顺序，默认与 series 一致 */
  referenceOrder?: string[];
  yAxis: FetusAxisConfig;
  xAxis: FetusAxisConfig;
  labels?: FetusTextLabel[];
  imageRef?: React.MutableRefObject<any>;
  onLoad?: () => void;
}

/** 为曲线数据补充 lineArea 字段，便于类型安全地使用 */
export function createFetusReference(data: any): FetusReferenceData {
  return {
    bottomLine: data.bottomLine,
    middleLine: data.middleLine,
    topLine: data.topLine,
    lineArea: get(data, 'lineArea'),
  };
}

/** 绘制胎儿生长曲线，返回所有可点击的数据点 */
export function drawFetusChart(options: FetusChartOptions): CanvasHitPoint[] {
  const {
    canvasId,
    theme,
    headerInfo,
    mlUltrasounds,
    width,
    height,
    baseLeft,
    baseTop,
    xStep,
    yStep,
    xCount,
    yCount,
    title = '胎儿生长曲线',
    series,
    referenceOrder,
    yAxis,
    xAxis,
    labels,
    imageRef,
    onLoad,
  } = options;

  const prepared = prepareCanvas(canvasId, theme, width, height);
  if (!prepared) return [];
  const { canvas, ctx } = prepared;

  const fontColor = get_text_color(theme);
  const lineColor = get_line_color(theme);

  drawCanvasHeader({
    ctx,
    headerInfo,
    width,
    baseTop,
    headerOffset: -60,
    title,
    titleOffset: -25,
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
    yAxis,
    xAxis,
  });

  // 右侧刻度说明与曲线分组名称
  ctx.fillStyle = fontColor;
  ctx.textAlign = 'center';
  (labels || []).forEach((label) => {
    const isGroup = label.kind === 'group';
    ctx.font = isGroup ? 'bold 18px normal' : xAxis.font;
    const x = isGroup
      ? baseLeft + (yCount - 6) * yStep
      : baseLeft + yCount * yStep;
    const y = baseTop + label.yFactor * xStep;
    ctx.fillText(label.text, x, y);
  });

  const origin: [number, number] = [baseLeft, baseTop + (xCount - 1) * xStep];
  const steps: [number, number] = [yStep, xStep / 2];

  const referenceMap: Record<string, FetusReferenceData> = {};
  series.forEach((item) => {
    referenceMap[item.key] = item.reference;
  });
  const orderedKeys = referenceOrder || series.map((item) => item.key);

  // 中线
  const middleLines: TPoint[][] = [];
  orderedKeys.forEach((key) => {
    const reference = referenceMap[key];
    if (reference?.middleLine) middleLines.push(reference.middleLine);
  });
  drawReferenceLines(ctx, origin, steps, middleLines);

  // 上下边界线
  const boundaryLines: TPoint[][] = [];
  orderedKeys.forEach((key) => {
    const reference = referenceMap[key];
    if (reference) {
      boundaryLines.push(reference.bottomLine, reference.topLine);
    }
  });
  drawReferenceLines(ctx, origin, steps, boundaryLines, { dashed: true });

  // 实际测量数据
  const seriesData = buildFetusSeries(
    mlUltrasounds,
    series.map(({ key, scale }) => ({ key, scale })),
  );
  const hitPoints: CanvasHitPoint[] = [];

  series.forEach((definition) => {
    const groups = seriesData[definition.key] || [];
    groups.forEach((points: CurvePoint[], childIndex: number) => {
      if (!points || points.length === 0) return;

      const lastPoint = points[points.length - 1];
      const color = judgeAreas(lastPoint, definition.reference.lineArea)
        ? get_fetus_color(theme, childIndex)
        : get_abnormal_color(theme);

      drawCurveLine({
        ctx,
        origin,
        steps,
        data: points,
        color,
        lineDash: [],
        lineWidth: 2,
        showPoints: true,
        pointColor: color,
        onPoint: (point, canvasX, canvasY) => {
          hitPoints.push({
            canvasX,
            canvasY,
            point: {
              x: point.gestationalWeek,
              y: point.value,
              line: definition.label,
              fetus: point.sort,
            },
          });
        },
      });
    });
  });

  if (imageRef) {
    imageRef.current = canvas.toDataURL('image/jpg');
  }
  onLoad?.();

  return hitPoints;
}