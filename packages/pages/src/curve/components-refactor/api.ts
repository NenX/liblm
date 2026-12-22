import { request } from '@lm_fe/utils';

const getBmi = async (pregnancyId: number, queryType: number) =>
  (await request.get(`/api/curve/bmi?pregnancyId=${pregnancyId}&queryType=${queryType}`)).data;

const getFundalHeight = async (pregnancyId: number) =>
  (await request.get(`/api/curve/fundalHeight?pregnancyId=${pregnancyId}`)).data;

const getOutpatientFetuGrowsOfOutpatient = async (id: string) => {
  const res = await request.get('/api/doctor/getOutpatientFetuGrowsOfOutpatient?id=' + id);
  return res.data;
};

const updateOutpatientFetuGrowsOfOutpatient = async (data: any) => {
  const res = await request.put('/api/doctor/updateOutpatientFetuGrowsOfOutpatient', data);
  return res.data;
};

export const curve_api = {
  /** 获取孕妇BMI数据 */
  getBmi,

  /** 获取孕妇宫高数据 */
  getFundalHeight,

  /** 获取胎儿生长数据 */
  getGrowth: async (pregnancyId: number) =>
    (await request.get(`/api/curve/growth?pregnancyId=${pregnancyId}`, {})).data,

  /** 更新胎儿超声数据 */
  updateUltrasounds: async (data: any) => (await request.put(`/api/ultrasounds`, data, {})).data,

  /** 添加胎儿超声数据 */
  createUltrasounds: async (data: any) => (await request.post(`/api/ultrasounds`, data)).data,

  /** 删除胎儿超声数据 */
  deleteUltrasounds: async (id: number) => (await request.delete(`/api/ultrasounds/${id}`)).data,

  further: {
    getUltrasoundFormConfig: async () =>
      (await request.get(`/api/form-descriptions?moduleName=prenatal-examination-further-ultrasound`)).data,
  },

  curve: {
    /** 获取孕妇BMI数据 */
    getBmi,
    /** 获取孕妇宫高数据 */
    getFundalHeight,
  },

  /** 获取胎儿生长曲线 */
  getOutpatientFetuGrowsOfOutpatient,
  /** 更新胎儿生长曲线 */
  updateOutpatientFetuGrowsOfOutpatient,
};