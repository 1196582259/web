import React, { useEffect, useState, forwardRef, useImperativeHandle } from 'react';
import Button from '../Button';
import './Modal.css';

export type ModalComponentProps = {
  visible?: boolean;
  onConfirm?: () => void;
  onCancel?: () => void;
  title?: string;
  footer?: React.ReactNode;
  contentHeight?: string;
};

type ModalProps = ModalComponentProps & Omit<React.HTMLProps<HTMLDivElement>, keyof ModalComponentProps>;

const DefaultFooter = ({ onConfirm, onCancel }: { onConfirm?: () => void; onCancel?: () => void }) => {
  return (
    <>
      <Button
        className="xui-modal-footer-button"
        onClick={() => {
          onCancel && onCancel();
        }}
      >
        Cancel
      </Button>
      <Button className="xui-modal-footer-button" onClick={() => onConfirm && onConfirm()}>
        OK
      </Button>
    </>
  );
};

// 定义Modal组件可以暴露的方法接口
export type ModalRef = {
  open: () => void;
  close: () => void;
};

export const Modal = forwardRef<ModalRef, ModalProps>(({
  visible,
  onConfirm,
  onCancel,
  className = '',
  title = 'Modal',
  footer,
  contentHeight = '500px',
  children,
  ...props
}, ref) => {
  const [visibleState, setVisibleState] = useState(visible || false);
  useEffect(() => {
    setVisibleState(visible || false);
  }, [visible]);
  const close = () => {
    if(visible === void 0) {
      setVisibleState(false);
    }
  }
  const open = () => {
    if(visible === void 0) {
      setVisibleState(true);
    }
  }

  useImperativeHandle(ref, () => ({
    close: close,
    open: open,
  }));
  const confirm = () => {
    close();
    onConfirm && onConfirm();
  };
  const cancel = () => {
    close();
    onCancel && onCancel();
  };

  return (
    <div className={`xui-modal ${className}`} {...props} style={{ display: visibleState ? 'block' : 'none' }}>
      <div className="xui-modal-title">
        <b>{title}</b>
      </div>
      <div className="xui-modal-content" style={{ height: contentHeight }}>
        {children}
      </div>
      <div className="xui-modal-footer">
        {footer ? footer : <DefaultFooter onConfirm={confirm} onCancel={cancel} />}

      </div>
    </div>
  );
});

