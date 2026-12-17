import { mchcLogger, rt_ctx } from '@lm_fe/env';
const ctx = rt_ctx;

import { MyFormSectionForm } from '@lm_fe/components_m';
import { AnyObject, safeExec } from '@lm_fe/utils';
import React, { useEffect } from 'react';

import { Form } from 'antd';
import { IModel_EarlyPregnancyCheckSurgeryType } from 'src/pages/fubao/.stupid_model';
import { splitOperationNameValues } from '../time-slot';
import localFormConfig, { refreshAppointmentTimeSlotOptions } from './form_config0';

// 预约弹窗配置以当前代码为准，不使用历史表配置，避免旧配置覆盖新的多选/时间段交互。
function getLocalTableColumns(isBackfill: boolean) {
  const columns = (localFormConfig as any)?.__lazy_config || (localFormConfig as any);
  if (!Array.isArray(columns)) return columns;
  return columns.map((column: any) =>
    column?.inputType === 'MyButton'
      ? { ...column, inputProps: { ...column.inputProps, btn_text: isBackfill ? '补录' : '预约' } }
      : column,
  );
}

interface IProps {
  data?: Partial<IModel_EarlyPregnancyCheckSurgeryType>;
}

const Form0 = function Form0({ data }: IProps) {
  const [form] = Form.useForm();
  const localTableColumns = getLocalTableColumns(!!data?.backfill);

  function handleBeforePopup(formData: AnyObject) {
    const schedulingDate = ctx.utils.formatDate(formData.appointmentDate || undefined);
    const operationName = splitOperationNameValues(formData.operationName).join(',');
    const operationNameList = splitOperationNameValues(formData.operationName);
    formData.appointmentPeople = formData.appointmentPeople || ctx.mchcEnv.user_data.firstName;
    formData.registrationDate = ctx.utils.formatDate(formData.registrationDate || undefined);
    formData.admissionTime = ctx.utils.formatDate(formData.admissionTime || undefined);
    const params = { 'schedulingDate.equals': schedulingDate };

    setTimeout(() => {
      ctx.request.get('/api/family/planning/getOpenSurgicalBySchedulingDate', { params, unboxing: true }).then(res => {
        const options = ctx.utils.expect_array(res.data);
        ctx.mchcEvent.emit('my_form', {
          type: 'item',
          name: 'operationNameList',
          action: 'set_options',
          data: options.map((value: string) => ({ value, label: value })),
        });
      });
      refreshAppointmentTimeSlotOptions(form, formData.appointmentDate, operationNameList, formData.id);
      ctx.mchcEvent.emit('custom_msg', { type: 'ts', data: { operationName, schedulingDate } });
    }, 600);

    return formData;
  }

  function setFormData(formData?: Partial<IModel_EarlyPregnancyCheckSurgeryType>) {
    if (formData) {
      const operationNameList = splitOperationNameValues(formData.operationName);
      form.setFieldsValue({
        ...formData,
        operationNameList: operationNameList.join(','),
      });
      if (formData.id || data?.id) {
        refreshAppointmentTimeSlotOptions(form, formData.appointmentDate, operationNameList, formData.id || data?.id);
      }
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

export default Form0;
