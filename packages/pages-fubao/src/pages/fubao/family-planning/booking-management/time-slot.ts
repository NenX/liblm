import { rt_ctx } from '@lm_fe/env';
import dayjs from 'dayjs';

const ctx = rt_ctx;

export interface AppointmentTimeSlotOption {
  value: string;
  label: string;
  periodStart: string;
  periodEnd: string;
  remaining: number | null;
  isExtra?: boolean;
}

let latestTimeSlotOptions: AppointmentTimeSlotOption[] = [];

export function getLatestTimeSlotOptions() {
  return latestTimeSlotOptions;
}

export function splitOperationNameValues(operationNames: any): string[] {
  if (Array.isArray(operationNames)) {
    return operationNames.map((item) => String(item).trim()).filter(Boolean);
  }
  if (typeof operationNames === 'string') {
    return operationNames.split(/[,，]/).map((item) => item.trim()).filter(Boolean);
  }
  return [];
}

function unwrapResponse(response: any) {
  if (response && response.data !== undefined) {
    return response.data;
  }
  return response;
}

function formatDateValue(value: any) {
  if (!value) return '';
  const date = dayjs(value);
  return date.isValid() ? date.format('YYYY-MM-DD') : '';
}

function normalizeTimeValue(value: any): string {
  if (value === null || value === undefined || value === '') return '';
  return String(value).slice(0, 5);
}

function remainingText(remaining: number | null) {
  return remaining === null ? '不限' : String(Math.max(remaining, 0));
}

/**
 * 读取服务端根据时间段号源、项目号源和当前预约占用合并计算后的可约时间段。
 */
export async function loadAppointmentTimeSlotOptions(dateValue: any, operationValue: any, excludeId?: number): Promise<AppointmentTimeSlotOption[]> {
  try {
    const date = formatDateValue(dateValue);
    const operationNames = splitOperationNameValues(operationValue);
    const params: any = { 'schedulingDate.equals': date };
    if (operationNames.length) params['operationName.equals'] = operationNames.join(',');
    if (excludeId) params.excludeId = excludeId;
    const response = await ctx.request.get('/api/family/planning/getSchedulingQuota', { params, unboxing: true });
    const data: any = unwrapResponse(response) || {};
    const configuredSlots: any[] = data.timeSlots || [];
    const options: AppointmentTimeSlotOption[] = configuredSlots
      .map((slot: any) => {
        const periodStart = normalizeTimeValue(slot.periodStart);
        const periodEnd = normalizeTimeValue(slot.periodEnd);
        const remaining = slot.remaining === undefined || slot.remaining === null ? null : Number(slot.remaining);
        return {
          value: `${periodStart}-${periodEnd}`,
          label: `${periodStart}-${periodEnd} 剩余${remainingText(remaining)}`,
          periodStart,
          periodEnd,
          remaining,
        };
      })
      .filter((slot: AppointmentTimeSlotOption) => slot.periodStart && slot.periodEnd
        && (slot.remaining === null || slot.remaining > 0));
    options.push({
      value: 'extra',
      label: '额外增加（不限号）',
      periodStart: '额外增加',
      periodEnd: '额外增加',
      remaining: null,
      isExtra: true,
    });
    latestTimeSlotOptions = options;
    return options;
  } catch (error) {
    console.warn('获取预约时间段号源失败', error);
    latestTimeSlotOptions = [{
      value: 'extra',
      label: '额外增加（不限号）',
      periodStart: '额外增加',
      periodEnd: '额外增加',
      remaining: null,
      isExtra: true,
    }];
    return latestTimeSlotOptions;
  }
}

export function getTimeSlotRangeByValues(values: any[]) {
  const options = latestTimeSlotOptions.filter((option) => values.includes(option.value) && !option.isExtra);
  if (!options.length) return null;
  const sorted = [...options].sort((a, b) => {
    const [ah, am] = a.periodStart.split(':').map(Number);
    const [bh, bm] = b.periodStart.split(':').map(Number);
    return (ah * 60 + am) - (bh * 60 + bm);
  });
  return {
    periodStart: sorted[0].periodStart,
    periodEnd: sorted[sorted.length - 1].periodEnd,
  };
}
