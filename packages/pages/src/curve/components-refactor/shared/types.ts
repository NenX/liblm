import { CSSProperties } from 'react';
import { TPoint } from '../../func';

/** 曲线画布组件的通用属性 */
export interface CurveCanvasProps {
  hidePrintBtn?: boolean;
  isAllPregnancies?: boolean;
  onLoad?(): void;
  headerInfo?: any;
  id?: any;
}

/** 兼容旧命名 */
export type IProps = CurveCanvasProps;

/** 统一后的曲线数据点 */
export interface CurvePoint extends TPoint {
  x: number;
  y: number;
  value?: any;
  sort?: any;
  gestationalWeek?: any;
}

/** 点击数据点后展示的弹窗数据 */
export interface PointModalData {
  x: any;
  y: any;
  line: any;
  fetus: any;
  style: CSSProperties;
}

/** 画布上可点击数据点的位置信息 */
export interface CanvasHitPoint {
  canvasX: number;
  canvasY: number;
  point: Omit<PointModalData, 'style'>;
}