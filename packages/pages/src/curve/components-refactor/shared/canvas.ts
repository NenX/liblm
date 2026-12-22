import { THEME } from '@lm_fe/provoke';
import { draw_info, get_canvas_el } from 'src/curve/utils';
import { setHorRules, setVerRules, TPoint } from '../../func';

export interface CanvasPoint {
  x: number;
  y: number;
}

export interface PreparedCanvas {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
}

export interface DrawCurveLineOptions<T extends CanvasPoint = CanvasPoint> {
  ctx: CanvasRenderingContext2D;
  origin: [number, number];
  steps: [number, number];
  data: T[];
  color: string;
  lineDash?: number[];
  lineWidth?: number;
  showPoints?: boolean;
  pointColor?: string;
  onPoint?: (point: T, canvasX: number, canvasY: number, index: number) => void;
}

export interface AxisOptions {
  font: string;
  label?: (index: number) => string | number | null | undefined;
  lineWidth?: (index: number) => number;
}

export interface GridOptions {
  ctx: CanvasRenderingContext2D;
  xCount: number;
  yCount: number;
  xStep: number;
  yStep: number;
  baseLeft: number;
  baseTop: number;
  lineColor: string;
  fontColor: string;
  yAxis: AxisOptions;
  xAxis: AxisOptions & { labelOffsetY?: number };
  yAxisTitle?: { text: string; font?: string };
  xAxisTitle?: { text: string; font?: string };
}

export interface HeaderOptions {
  ctx: CanvasRenderingContext2D;
  headerInfo?: any;
  width: number;
  baseTop: number;
  headerOffset: number;
  title: string;
  titleOffset: number;
  fontColor: string;
}

export interface ReferenceLinesOptions {
  dashed?: boolean;
  showPoints?: boolean;
  color?: string;
  pointColor?: string;
}

/** 获取画布并重置尺寸，尺寸变化会同时重置绘图上下文状态 */
export function prepareCanvas(id: string, theme: THEME, width: number, height: number): PreparedCanvas | null {
  const canvas = get_canvas_el(id, theme);
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  canvas.width = width;
  canvas.height = height;
  return { canvas, ctx };
}

/** 绘制顶部患者信息与图表标题 */
export function drawCanvasHeader({
  ctx,
  headerInfo,
  width,
  baseTop,
  headerOffset,
  title,
  titleOffset,
  fontColor,
}: HeaderOptions) {
  ctx.fillStyle = fontColor;
  ctx.font = 'bold 16px normal';
  ctx.textAlign = 'center';
  ctx.fillText(`${draw_info(headerInfo)}`, width / 2, baseTop + headerOffset);
  ctx.fillText(title, width / 2, baseTop + titleOffset);
}

/** 将数据坐标转换为画布坐标 */
export function toCanvasCoordinates(origin: [number, number], steps: [number, number], point: CanvasPoint) {
  return {
    x: origin[0] + steps[0] * point.x,
    y: origin[1] - steps[1] * point.y,
  };
}

/** 绘制一条曲线（折线 + 可选数据点） */
export function drawCurveLine<T extends CanvasPoint>({
  ctx,
  origin,
  steps,
  data,
  color,
  lineDash = [],
  lineWidth = 2,
  showPoints = false,
  pointColor,
  onPoint,
}: DrawCurveLineOptions<T>) {
  data.forEach((item, index) => {
    const current = toCanvasCoordinates(origin, steps, item);

    ctx.beginPath();
    ctx.setLineDash(lineDash);
    ctx.lineWidth = lineWidth;

    if (index < data.length - 1) {
      const next = toCanvasCoordinates(origin, steps, data[index + 1]);
      ctx.moveTo(current.x, current.y);
      ctx.lineTo(next.x, next.y);
    }

    ctx.strokeStyle = color;
    ctx.stroke();

    if (showPoints) {
      ctx.beginPath();
      ctx.setLineDash([]);
      ctx.arc(current.x, current.y, 3, 0, 2 * Math.PI);
      ctx.fillStyle = pointColor ?? color;
      ctx.fill();
      onPoint?.(item, current.x, current.y, index);
    }
  });
}

/** 批量绘制参考线 */
export function drawReferenceLines(
  ctx: CanvasRenderingContext2D,
  origin: [number, number],
  steps: [number, number],
  lines: TPoint[][],
  options: ReferenceLinesOptions = {},
) {
  const color = options.color ?? '#787878';
  lines.forEach((line) => {
    if (!line) return;
    drawCurveLine({
      ctx,
      origin,
      steps,
      data: line,
      color,
      lineDash: options.dashed ? [8] : [],
      lineWidth: 2,
      showPoints: options.showPoints,
      pointColor: options.pointColor ?? color,
    });
  });
}

/** 绘制坐标网格与刻度标签 */
export function drawGrid({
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
  yAxisTitle,
  xAxisTitle,
}: GridOptions) {
  ctx.strokeStyle = lineColor;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  // 横向网格线 + 纵轴刻度
  for (let i = 0; i < xCount; i++) {
    ctx.beginPath();
    ctx.lineWidth = yAxis.lineWidth ? yAxis.lineWidth(i) : 1;
    ctx.moveTo(baseLeft, baseTop + xStep * i);
    ctx.lineTo(baseLeft + (yCount - 1) * yStep, baseTop + xStep * i);
    ctx.fillStyle = fontColor;
    ctx.font = yAxis.font;

    const label = yAxis.label?.(i);
    if (label !== null && label !== undefined) {
      ctx.fillText(String(label), baseLeft - 20, (xCount - 1) * xStep + baseTop - i * xStep);
    }
    ctx.stroke();
  }

  if (yAxisTitle) {
    ctx.font = yAxisTitle.font ?? 'bold 12px normal';
    ctx.fillText(yAxisTitle.text, baseLeft - 20, baseTop - 20);
  }

  // 纵向网格线 + 横轴刻度
  for (let i = 0; i < yCount; i++) {
    ctx.beginPath();
    ctx.lineWidth = xAxis.lineWidth ? xAxis.lineWidth(i) : 1;
    ctx.moveTo(yStep * i + baseLeft, baseTop);
    ctx.lineTo(yStep * i + baseLeft, baseTop + xStep * (xCount - 1));
    ctx.fillStyle = fontColor;
    ctx.font = xAxis.font;

    const label = xAxis.label?.(i);
    if (label !== null && label !== undefined) {
      ctx.fillText(
        String(label),
        baseLeft + i * yStep,
        xStep * xCount + baseTop + (xAxis.labelOffsetY ?? 0),
      );
    }
    ctx.stroke();
  }

  if (xAxisTitle) {
    ctx.font = xAxisTitle.font ?? 'bold 12px normal';
    ctx.fillText(xAxisTitle.text, yStep * yCount + baseLeft + 15, (xCount - 1) * xStep + baseTop);
  }

  // 坐标轴外侧刻度线
  const origin: [number, number] = [baseLeft, baseTop + (xCount - 1) * xStep];
  setVerRules(ctx, origin, (yCount - 1) * yStep, lineColor, 1, yStep, 5);
  setHorRules(ctx, origin, (xCount - 1) * xStep, lineColor, 1, xStep, 5);
}