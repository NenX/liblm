import { MyIcon } from '@lm_fe/components';
import { use_provoke } from '@lm_fe/provoke';
import { Button, Radio } from 'antd';
import { get } from 'lodash';
import React, { useEffect, useRef } from 'react';
import ReactToPrint from 'react-to-print';
import { printCanvas } from '../../func';
import { curve_api } from '../api';
import { IProps } from '../shared/types';
import { BmiRecord, drawBmiChart } from './bmiChart';
import './index.less';

const recordOptions = [
  { label: '全部', value: 0 },
  { label: '产检记录', value: 1 },
  { label: '居家记录', value: 2 },
];

export default function BmiCanvas(props: IProps) {
  const { sys_theme, config } = use_provoke('sys_theme', 'config');
  const { headerInfo, id } = props;

  const imageRef = useRef<any>();
  const recordsRef = useRef<Record<number, BmiRecord>>({});

  const defaultType = config.医生端_BMI曲线类型 ?? 0;

  function drawByType(type: number) {
    const record = recordsRef.current[type] || {};
    drawBmiChart({
      record,
      theme: sys_theme,
      headerInfo,
      imageRef,
      onLoad: props.onLoad,
    });
  }

  useEffect(() => {
    let cancelled = false;
    const pregnancyId = get(headerInfo, 'id') || id;

    Promise.all([
      curve_api.curve.getBmi(pregnancyId, 0),
      curve_api.curve.getBmi(pregnancyId, 1),
      curve_api.curve.getBmi(pregnancyId, 2),
    ]).then(([res0, res1, res2]) => {
      if (cancelled) return;
      recordsRef.current = { 0: res0, 1: res1, 2: res2 };
      drawByType(defaultType);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  function handleRadioChange(e: any) {
    drawByType(e.target.value);
  }

  return (
    <div className="bmi-wrapper">
      <Radio.Group
        className="bmi-radio"
        options={recordOptions}
        defaultValue={defaultType}
        onChange={handleRadioChange}
      />
      {!props.hidePrintBtn && (
        <ReactToPrint
          trigger={() => (
            <Button type="primary" size="small" className="print-btn">
              <MyIcon value="PrinterOutlined" /> 打印
            </Button>
          )}
          content={() => printCanvas('bmi-canvas')}
        />
      )}

      <canvas id="bmi-canvas" className="bmi-canvas">
        您的浏览器不支持canvas，请更换浏览器.
      </canvas>
    </div>
  );
}