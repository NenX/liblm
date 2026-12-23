import { MyIcon } from '@lm_fe/components';
import { Button, Space } from 'antd';
import React, { useEffect } from 'react';
import ReactToPrint from 'react-to-print';
import { printCanvas } from '../../func';
import { PointModal } from '../shared/PointModal';
import { drawFetusChart } from '../shared/fetusChart';
import {
  FETUS_LABELS,
  FETUS_LAYOUT,
  FETUS_SERIES,
  FETUS_X_AXIS,
  FETUS_Y_AXIS,
} from './chartConfig';
import { FetuGrowsEdit } from './FetuGrowsEdit';
import './index.less';
import { IProps, use_fetus_interaction } from './use_fetus';

export default function FetusCanvas(props: IProps) {
  const { isAllPregnancies } = props;
  const {
    sys_theme,
    formData,
    imageRef,
    isShowPointModal,
    set_isShowPointModal,
    pointData,
    getFetusData,
    setHitPoints,
  } = use_fetus_interaction(props);

  useEffect(() => {
    if (!formData) return;

    const hitPoints = drawFetusChart({
      ...FETUS_LAYOUT,
      theme: sys_theme,
      headerInfo: props.headerInfo,
      mlUltrasounds: formData.mlUltrasounds,
      series: FETUS_SERIES,
      yAxis: FETUS_Y_AXIS,
      xAxis: FETUS_X_AXIS,
      labels: FETUS_LABELS,
      imageRef,
      onLoad: props.onLoad,
    });
    setHitPoints(hitPoints);
  }, [formData]);

  return (
    <div className="fetus-wrapper">
      {!props.hidePrintBtn && (
        <Space className="btn-wrapper">
          <ReactToPrint
            trigger={() => (
              <Button type="primary" size="small">
                <MyIcon value="PrinterOutlined" />
                打印
              </Button>
            )}
            content={() => printCanvas('fetus-canvas')}
          />
          {!isAllPregnancies && <FetuGrowsEdit value={formData} onSubmit={getFetusData} />}
        </Space>
      )}

      <canvas id="fetus-canvas" className="fetus-canvas">
        您的浏览器不支持canvas，请更换浏览器.
      </canvas>
      <PointModal
        visible={isShowPointModal}
        pointData={pointData}
        onCancel={() => set_isShowPointModal(false)}
      />
    </div>
  );
}