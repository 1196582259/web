import React from 'react';
import './Card.css'

const CardWidth = (width: string | number | undefined) => {
    let val = 400
    if(width === 'auto') {
      return 'auto'
    }
    if(typeof width === 'string') {
      try {        
        val = Number(width.replaceAll('px', ''))
      }catch{
        val = 400
      }
    } else if(typeof width === 'number') {
      val = width
    }
    return `${val}px`
}

export const Card: React.FC<{ title?: string; header?: React.ReactNode; footer?: React.ReactNode; width?: number | string, children?: React.ReactNode }> = ({ children, title, header, footer, width }) => {
  return (
    <div className="xui-card" style={{ height: '100%', width: CardWidth(width) }}>
      {header ? <div className="xui-card-header">{header}</div> : title && <div className='xui-card-header'>{title}</div>}
      {children}
      {footer && <div className="xui-card-footer">{footer}</div>}
    </div>
  );
};
