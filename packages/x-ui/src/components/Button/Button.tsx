import React from 'react';
import type { ButtonHTMLAttributes } from 'react';
import { Box } from '../../core/Box/Box.tsx';
import type { BoxProps } from '../../core/Box/Box.tsx';

import './styles.css'


interface ButtonProps extends BoxProps<'button'> {
  variant?: 'primary' | 'secondary' | 'outline' | 'text';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  className?: string;
}

/**
 * 基础按钮组件
 * @param props - 按钮属性
 * @returns React按钮组件
 */
const Button = ({
  variant = 'primary',
  size = 'medium',
  disabled = false,
  className = '',
  as = 'button',
  children,
  ...rest
}: ButtonProps) => {
  // 构建类名
  const baseClasses = 'xui-button';
  const variantClass = `xui-button--${variant}`;
  const sizeClass = `xui-button--${size}`;
  const disabledClass = disabled ? 'xui-button--disabled' : '';
  
  return (
    <Box
      as={as}
      className={`${baseClasses} ${variantClass} ${sizeClass} ${className}`}
      disabled={disabled}
      {...rest}
    >
      {children}  
    </Box>
  );
};

export default Button;