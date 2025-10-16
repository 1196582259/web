import React from 'react';
import { useId } from 'react';
import './Switch.css'

export const Switch: React.FC<{checked?: boolean, onChange?: Function}> = ({ checked, onChange }) => {
  const id = useId();
  return (
    <div className='xui-switch-root'>
      <label htmlFor={id} className='xui-switch-label'>
        <input type="checkbox" checked={checked} id={id} className='xui-switch-input' onChange={(e) => onChange?.(e)} />
        <span className='xui-switch-track'>
          <span className='xui-switch-thumb'></span>
        </span>
      </label>
    </div>
  );
};
