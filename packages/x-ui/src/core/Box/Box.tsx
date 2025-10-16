
import React, { forwardRef } from 'react';

export type BoxProps<T extends React.ElementType> = {
  // 多态组件的核心：指定要渲染的元素类型，默认为 div
  as?: T;
  // 自定义样式相关 props
  className?: string;
  // 其他额外属性
  [key: string]: any;
} & Omit<React.ComponentPropsWithoutRef<T>, 'as' | 'className'>;

export const _Box = <T extends React.ElementType>(props: BoxProps<T>, ref: React.Ref<T>) => {
  const {
    as = 'div',
    ...rest
  } = props;
  const Element = as;
  return <>
    <Element {...rest} ref={ref} />
  </>
}


export const Box = forwardRef(_Box);