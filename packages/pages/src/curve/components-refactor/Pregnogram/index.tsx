import { MyIcon } from '@lm_fe/components';
import { use_provoke } from '@lm_fe/provoke';
import { Button } from 'antd';
import { get } from 'lodash';
import React, { useEffect, useRef } from 'react';
import ReactToPrint from 'react-to-print';
import { printCanvas } from '../../func';
import { curve_api } from '../api';
import { IProps } from '../shared/types';
import { drawPregnogramChart } from './pregnogramChart';
import './index.less';

export default function Pregnogram(props: IProps) {
  const sys_theme = use_provoke((s) => s.sys_theme);
  const { headerInfo, id } = props;
  const imageRef = useRef<any>();

  useEffect(() => {
    let cancelled = false;
    const pregnancyId = get(headerInfo, 'id') || id;

    curve_api.curve.getFundalHeight(pregnancyId).then((res) => {
      if (cancelled) return;
      drawPregnogramChart({
        theme: sys_theme,
        headerInfo,
        items: get(res, 'items'),
        imageRef,
        onLoad: props.onLoad,
      });
    });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="pregnogram-wrapper">
      {!props.hidePrintBtn && (
        <ReactToPrint
          trigger={() => (
            <Button size="small" type="primary" className="print-btn">
              <MyIcon value="PrinterOutlined" />
              打印
            </Button>
          )}
          content={() => printCanvas('pregnogram-canvas')}
        />
      )}

      <canvas id="pregnogram-canvas" className="pregnogram-canvas">
        您的浏览器不支持canvas，请更换浏览器.
      </canvas>
    </div>
  );
}