import { use_provoke } from '@lm_fe/provoke';
import { get } from '@lm_fe/utils';
import { useCallback, useEffect, useRef, useState } from 'react';
import { get_line_color, get_text_color } from 'src/curve/utils';
import { curve_api } from '../api';
import { CanvasHitPoint, CurveCanvasProps, PointModalData } from './types';

export const FETUS_CANVAS_ID = 'fetus-canvas';

/**
 * 胎儿生长曲线公共逻辑：
 * - 获取超声数据
 * - 管理数据点弹窗
 * - 监听画布点击并命中数据点
 */
export function use_fetus_interaction(props: CurveCanvasProps, canvasId = FETUS_CANVAS_ID) {
  const { headerInfo, id } = props;
  const pid: string = get(headerInfo, 'id') || id;

  const sys_theme = use_provoke((s) => s.sys_theme);
  const line_color = get_line_color(sys_theme);
  const font_color = get_text_color(sys_theme);

  const [formData, set_formData] = useState<any>();
  const [isShowPointModal, set_isShowPointModal] = useState(false);
  const [pointData, set_pointData] = useState<PointModalData>();
  const imageRef = useRef<any>();
  const hitPointsRef = useRef<CanvasHitPoint[]>([]);

  const setHitPoints = useCallback((points: CanvasHitPoint[]) => {
    hitPointsRef.current = points;
  }, []);

  const getFetusData = useCallback(async () => {
    const res = await curve_api.getOutpatientFetuGrowsOfOutpatient(pid);
    set_formData(res);
  }, [pid]);

  useEffect(() => {
    let cancelled = false;
    curve_api.getOutpatientFetuGrowsOfOutpatient(pid).then((res) => {
      if (!cancelled) set_formData(res);
    });
    return () => {
      cancelled = true;
    };
  }, [pid]);

  useEffect(() => {
    const canvas = document.getElementById(canvasId) as HTMLCanvasElement | null;
    if (!canvas) return;

    const handleClick = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.pageX - rect.left;
      const y = e.pageY - rect.top;

      let hit: CanvasHitPoint | undefined;
      for (const item of hitPointsRef.current) {
        if (
          x > item.canvasX - 5 &&
          x < item.canvasX + 5 &&
          y > item.canvasY - 5 &&
          y < item.canvasY + 5
        ) {
          hit = item;
          break;
        }
      }
      if (!hit) return;

      set_pointData({
        ...hit.point,
        style: {
          position: 'fixed',
          top: e.pageY,
          left: e.pageX,
        },
      });
      set_isShowPointModal(true);
    };

    canvas.addEventListener('click', handleClick, false);
    return () => canvas.removeEventListener('click', handleClick, false);
  }, [canvasId]);

  return {
    sys_theme,
    line_color,
    font_color,
    formData,
    isShowPointModal,
    set_isShowPointModal,
    pointData,
    set_pointData,
    set_formData,
    imageRef,
    getFetusData,
    setHitPoints,
  };
}