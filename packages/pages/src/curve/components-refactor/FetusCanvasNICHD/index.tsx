import { MyIcon } from '@lm_fe/components';
import { Button, Radio, Space } from 'antd';
import React, { useEffect, useState } from 'react';
import ReactToPrint from 'react-to-print';
import { printCanvas } from '../../func';
import { PointModal } from '../shared/PointModal';
import { drawFetusChart } from '../shared/fetusChart';
import { IProps } from '../shared/types';
import { use_fetus_interaction } from '../shared/useFetus';
import { FetuGrowsEdit } from '../FetusCanvas/FetuGrowsEdit';
import {
  NICHD_BASE_LAYOUT,
  NICHD_CURVE_OPTIONS,
  NICHD_CURVES,
  NICHD_X_AXIS,
  NICHD_Y_AXIS_FONT,
  NichdCurveKey,
} from './chartConfig';
import './index.less';

export default function FetusCanvasNICHD(props: IProps) {
  const { isAllPregnancies } = props;
  const [currentCurve, setCurrentCurve] = useState<NichdCurveKey>('bpd');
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

    const curve = NICHD_CURVES[currentCurve];
    const hitPoints = drawFetusChart({
      canvasId: NICHD_BASE_LAYOUT.canvasId,
      width: NICHD_BASE_LAYOUT.width,
      height: NICHD_BASE_LAYOUT.height,
      baseLeft: NICHD_BASE_LAYOUT.baseLeft,
      baseTop: NICHD_BASE_LAYOUT.baseTop,
      yStep: NICHD_BASE_LAYOUT.yStep,
      yCount: NICHD_BASE_LAYOUT.yCount,
      xStep: curve.xStep,
      xCount: curve.xCount,
      theme: sys_theme,
      headerInfo: props.headerInfo,
      mlUltrasounds: formData.mlUltrasounds,
      series: curve.series,
      referenceOrder: curve.referenceOrder,
      yAxis: {
        font: NICHD_Y_AXIS_FONT,
        label: curve.yAxisLabel,
        lineWidth: () => 1,
      },
      xAxis: NICHD_X_AXIS,
      labels: curve.labels,
      imageRef,
      onLoad: props.onLoad,
    });
    setHitPoints(hitPoints);
  }, [formData, currentCurve]);

  function handleIndexBtn(e: any) {
    setCurrentCurve(e.target.value);
  }

  return (
    <div className="fetus-wrapper">
      <p style={{ position: 'absolute', top: 8, left: 40, margin: 0 }}>
        指标：
        <Radio.Group
          className="bmi-radio"
          value={currentCurve}
          options={NICHD_CURVE_OPTIONS}
          onChange={handleIndexBtn}
        />
      </p>
      {!props.hidePrintBtn && (
        <Space style={{ position: 'absolute', top: 8, right: 50 }}>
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
      <span className="fetus-wrapper-note">依据：NICHD亚裔胎儿生长曲线</span>
    </div>
  );
}