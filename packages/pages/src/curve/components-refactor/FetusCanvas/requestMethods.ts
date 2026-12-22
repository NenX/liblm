import { curve_api } from '../api';

/** 获取胎儿生长曲线 */
export async function getOutpatientFetuGrowsOfOutpatient(id: string) {
  return curve_api.getOutpatientFetuGrowsOfOutpatient(id);
}

/** 更新胎儿生长曲线 */
export async function updateOutpatientFetuGrowsOfOutpatient(data: any) {
  return curve_api.updateOutpatientFetuGrowsOfOutpatient(data);
}

export default {
  getOutpatientFetuGrowsOfOutpatient,
  updateOutpatientFetuGrowsOfOutpatient,
};