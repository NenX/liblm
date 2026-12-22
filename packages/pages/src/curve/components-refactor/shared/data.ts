import { cloneDeep } from 'lodash';
import { CurvePoint } from './types';

/** 解析孕周，支持 "20" 与 "20+3" 两种格式 */
export function parseGestationalWeek(value: any): number | null {
  if (value === null || value === undefined || value === '') return null;

  if (typeof value === 'number') {
    return isFinite(value) ? value : null;
  }

  const text = String(value).trim();
  if (!text) return null;

  if (text.indexOf('+') !== -1) {
    const [weekPart, dayPart] = text.split('+');
    const result = Number(weekPart) + Number(dayPart) / 7;
    return isNaN(result) ? null : result;
  }

  const result = Number(text);
  return isNaN(result) ? null : result;
}

/** 将 BMI 原始数据转换为画布坐标数据 */
export function normalizeBmiItems(items: any[] | undefined, weight: any): CurvePoint[] {
  const list = cloneDeep(items || []);

  list.forEach((item: any) => {
    if (!item.weight || !item.week) {
      item.weight = 0;
      item.week = 0;
    } else {
      item.weight = item.weight - Number(weight);
      const week = parseGestationalWeek(item.week);
      if (week !== null) {
        item.week = week;
      }
    }
  });

  return list
    .filter((item: any) => item.week >= 0 && item.week <= 39 && item.weight >= -8 && item.weight <= 24)
    .map((item: any) => ({
      ...item,
      x: item.week,
      y: item.weight,
    }));
}

/** 将宫高原始数据转换为画布坐标数据 */
export function normalizeFundalHeightItems(items: any[] | undefined): CurvePoint[] {
  const list = cloneDeep(items || []);

  list.forEach((item: any) => {
    if (!item.fundalHeight || !item.week) {
      item.fundalHeight = 0;
      item.week = -1;
    } else {
      item.fundalHeight = Number(item.fundalHeight) - 12;
      const week = parseGestationalWeek(item.week);
      if (week !== null) {
        item.week = week;
      }
      item.week = item.week - 15;
    }
  });

  return list
    .filter(
      (item: any) =>
        item.week >= 0 && item.week <= 27 && item.fundalHeight >= 0 && item.fundalHeight <= 30,
    )
    .map((item: any) => ({
      ...item,
      x: item.week,
      y: item.fundalHeight,
    }));
}

export interface FetusSeriesSource {
  key: string;
  scale?: number;
}

/**
 * 将胎儿超声记录按指标、胎儿序号分组
 * 返回结构: { [指标key]: CurvePoint[][] }，第一维为胎儿序号
 */
export function buildFetusSeries(
  mlUltrasounds: any[] | undefined,
  defs: FetusSeriesSource[],
): Record<string, CurvePoint[][]> {
  const result: Record<string, CurvePoint[][]> = {};
  defs.forEach((def) => {
    result[def.key] = [];
  });

  (mlUltrasounds || []).forEach((item) => {
    const week = parseGestationalWeek(item.gestationalWeek);
    if (week === null) return;

    const sort = +item.fetal - 1;

    defs.forEach((def) => {
      const raw = item[def.key];
      const value = Number(raw);
      const y = value / (def.scale ?? 1);

      if (week && raw && week >= 10 && week <= 40 && y <= 110) {
        const series = result[def.key];
        const arr = series[sort] || [];
        arr.push({
          x: week - 10,
          y,
          value,
          gestationalWeek: item.gestationalWeek,
          sort: item.fetal,
        });
        series[sort] = arr;
      }
    });
  });

  return result;
}