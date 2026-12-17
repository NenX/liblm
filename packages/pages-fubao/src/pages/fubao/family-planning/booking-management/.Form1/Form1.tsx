import { mchcLogger, rt_ctx } from '@lm_fe/env';
const ctx = rt_ctx;

import { MyFormSectionForm } from '@lm_fe/components_m';
import { AnyObject, safeExec } from '@lm_fe/utils';
import React, { useEffect } from 'react';

import { Form } from 'antd';
import { IModel_EarlyPregnancyCheckSurgeryType } from '../../../.stupid_model';
import { getAppointmentTimeRangeText } from '../util';
import localFormConfig from './form_config1';

// 签到弹窗使用当前代码配置，避免数据库中的旧表单配置继续显示旧的“上午/下午”时间段。
const localTableColumns = (localFormConfig as any)?.__lazy_config || (localFormConfig as any);

interface IProps {
  data?: Partial<IModel_EarlyPregnancyCheckSurgeryType>;
}

const Form1 = function Form1({ data }: IProps) {
  const [form] = Form.useForm();

  function handleBeforePopup(formData: AnyObject) {
    formData.signInRegistrant = formData.signInRegistrant || ctx.mchcEnv.user_data.firstName;
    formData.signInTime = ctx.utils.formatDate(formData.signInTime || undefined);
    return formData;
  }

  function setFormData(formData?: Partial<IModel_EarlyPregnancyCheckSurgeryType>) {
    if (formData) {
      form.setFieldsValue({
        ...formData,
        appointmentTimeRangeText: getAppointmentTimeRangeText(formData),
      });
    }
  }

  useEffect(() => {
    mchcLogger.log('xxf data', data);
    if (data) {
      try {
        setTimeout(() => {
          const value = safeExec(handleBeforePopup, data) ?? data;
          setFormData(value);
        }, 50);
      } catch (e) {
      }
    }
    return () => {};
  }, [data]);

  return (
    <div>
      <MyFormSectionForm form={form} formDescriptions={localTableColumns} />
    </div>
  );
};

export default Form1;
