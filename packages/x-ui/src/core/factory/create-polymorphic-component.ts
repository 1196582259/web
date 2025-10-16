// 工厂函数，创建一个可配置的多态组件

// 合并props，覆盖props
type ExtendedProps<Props = {}, OverrideProps = {}> = OverrideProps & Omit<Props, keyof OverrideProps>;

// 枚举：基础html元素字符串  |  React组件(懒加载组件、普通组件)
// type ElementType = keyof React.JSX.IntrinsicElements | React.JSXElementConstructor<any>;
type ElementType = React.ElementType

// 获取元素原有的属性（html元素）或props（React组件）
// LibraryManagedAttributes 属性转换：合并默认属性，属性覆盖，属性类型转换，组件特定行为
type PropsOf<T extends ElementType> = React.JSX.LibraryManagedAttributes<T, React.ComponentPropsWithRef<T>>;


type ComponentProp<T> = {
  component?: T;
};

// 继承的props
type InheritedProps<T extends ElementType, Props = {}> = ExtendedProps<PropsOf<T>, Props>;

export type PolymorphicRef<T> = T extends React.ElementType ? React.ComponentPropsWithRef<T>['ref'] : never;

export type PolymorphicComponentProps<T, Props = {}> = T extends React.ElementType ?
  InheritedProps<T, Props & ComponentProp<T>> :
  never;


/**
 * 工厂函数，创建一个可配置的多态组件
 * @param Component 基础组件
 * @returns 多态组件
 */
export const createPolymorphicComponent = <ComponentDefaultType, Props, StaticComponents = Record<string, never>>(
  component: any
) => {

  type ComponentProps<T> = PolymorphicComponentProps<T, Props>;
  type _PolymorphicComponent = <T = ComponentDefaultType>(
    props: ComponentProps<T>,
  ) => React.ReactElement;

  type ComponentProperties = Omit<React.FunctionComponent<ComponentProp<any>>, never>;

  type PolymorphicComponent = _PolymorphicComponent & ComponentProperties;

  return component as PolymorphicComponent;
};
