import { describe, expect, it } from 'vitest';
import {
  buildFetusSeries,
  normalizeBmiItems,
  normalizeFundalHeightItems,
  parseGestationalWeek,
} from './data';

describe('parseGestationalWeek', () => {
  it('parses week strings and numbers', () => {
    expect(parseGestationalWeek('20')).toBe(20);
    expect(parseGestationalWeek(20)).toBe(20);
    expect(parseGestationalWeek('20+3')).toBeCloseTo(20 + 3 / 7);
    expect(parseGestationalWeek('')).toBeNull();
    expect(parseGestationalWeek(null)).toBeNull();
    expect(parseGestationalWeek('abc')).toBeNull();
  });
});

describe('normalizeBmiItems', () => {
  it('converts week/weight to chart coordinates and filters out-of-range points', () => {
    const items = [
      { week: '20+3', weight: 60 },
      { week: '10', weight: 50 },
      { week: '', weight: 60 },
      { week: '50', weight: 70 },
    ];

    const result = normalizeBmiItems(items, 50);

    expect(result).toHaveLength(3);
    expect(result[0].x).toBeCloseTo(20 + 3 / 7);
    expect(result[0].y).toBe(10);
    expect(result[1].x).toBe(10);
    expect(result[1].y).toBe(0);
    expect(result[2].x).toBe(0);
    expect(result[2].y).toBe(0);
    expect(items[0].week).toBe('20+3');
    expect(items[0].weight).toBe(60);
  });
});

describe('normalizeFundalHeightItems', () => {
  it('converts fundal height to chart coordinates', () => {
    const items = [
      { week: '20+3', fundalHeight: '30' },
      { week: '30', fundalHeight: '20' },
      { week: '10', fundalHeight: '20' },
      { week: '', fundalHeight: '18' },
    ];

    const result = normalizeFundalHeightItems(items);

    expect(result).toHaveLength(2);
    expect(result[0].x).toBeCloseTo(20 + 3 / 7 - 15);
    expect(result[0].y).toBe(18);
    expect(result[1].x).toBe(15);
    expect(result[1].y).toBe(8);
  });
});

describe('buildFetusSeries', () => {
  it('groups values by indicator and fetal index with scaling', () => {
    const records = [
      { gestationalWeek: '20+3', bpd: '50', ac: '200', fetal: '1' },
      { gestationalWeek: '25', bpd: '60', ac: '250', fetal: '2' },
      { gestationalWeek: '5', bpd: '10', ac: '20', fetal: '1' },
    ];

    const result = buildFetusSeries(records, [
      { key: 'bpd' },
      { key: 'ac', scale: 10 },
    ]);

    expect(result.bpd[0]).toHaveLength(1);
    expect(result.bpd[0][0]).toMatchObject({
      x: 20 + 3 / 7 - 10,
      y: 50,
      value: 50,
      sort: '1',
      gestationalWeek: '20+3',
    });
    expect(result.ac[0][0].y).toBe(20);
    expect(result.bpd[1][0].x).toBe(15);
    expect(result.bpd[1][0].y).toBe(60);
  });
});