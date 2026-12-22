import { Modal } from 'antd';
import React from 'react';
import { PointModalData } from './types';

interface PointModalProps {
  visible: boolean;
  pointData?: PointModalData;
  onCancel(): void;
}

export function PointModal({ visible, pointData, onCancel }: PointModalProps) {
  if (!visible || !pointData) return null;

  return (
    <Modal
      style={pointData.style}
      className="point-modal"
      visible={visible}
      footer={null}
      onCancel={onCancel}
    >
      <span className="info-item">孕周：{pointData.x}</span>
      <span className="info-item">
        {pointData.line}：{pointData.y}
      </span>
      <span>胎儿信息：胎儿{pointData.fetus}</span>
    </Modal>
  );
}