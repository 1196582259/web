type DeepPartial<T> = T extends object
  ? {
      [P in keyof T]?: DeepPartial<T[P]>;
    }
  : T;

function createWithDefaults<T extends object>(defaultConfig: T, customConfig?: DeepPartial<T>): T {
  if (typeof defaultConfig !== 'object' || defaultConfig === null) {
    return customConfig !== undefined ? (customConfig as T) : defaultConfig;
  }

  if (Array.isArray(defaultConfig)) {
    const arr = [...defaultConfig] as T & any[];
    if (customConfig && Array.isArray(customConfig)) {
      arr.push(...customConfig);
    }
    return arr;
  }

  const result: Record<string, any> = { ...defaultConfig };
  const custom = customConfig as Record<string, any>;

  for (const key in custom) {
    if (Object.prototype.hasOwnProperty.call(custom, key)) {
      result[key] = createWithDefaults(defaultConfig[key as keyof T] as object, custom[key]);
    }
  }

  return result as T;
}

// 工具类型：递归定义默认值类型（类型层面约束）
type DefaultValue<T> =
  T extends number ? 0 :
  T extends string ? "" :
  T extends boolean ? false :
  T extends Array<infer U> ? DefaultValue<U>[] : // 数组元素递归处理
  T extends object ? { [K in keyof T]: DefaultValue<T[K]> } : // 对象属性递归处理
  T;

/**
 * 通用默认值生成函数
 * @returns 基于输入类型 T 自动生成的默认值（number→0，string→""等）
 */
export function createDefault<T>(): DefaultValue<T> {
  // 递归生成默认值的核心逻辑
  const getDefault = (type: unknown): any => {
    switch (typeof type) {
      case 'number':
        return 0;
      case 'string':
        return '';
      case 'boolean':
        return false;
      case 'object':
        if (type === null) return null;
        if (Array.isArray(type)) {
          // 数组默认值：空数组（或根据元素类型生成默认元素）
          return [];
        }
        // 对象默认值：递归生成每个属性的默认值
        const obj: Record<string, any> = {};
        // 这里通过类型断言获取对象键（运行时依赖类型结构）
        (Object.keys(type as object)).forEach(key => {
          obj[key] = getDefault((type as Record<string, any>)[key]);
        });
        return obj;
      default:
        return undefined;
    }
  };

  // 关键：通过类型断言触发类型匹配，结合递归逻辑生成默认值
  return getDefault({} as T) as DefaultValue<T>;
}




type tmp = {
  cluster_name: string;
  ip: string;
  port: number;
  hasCave: boolean;
  lastRunTime: number;
  archivePath: string;
};
const defaultValues = createDefault<tmp>();
console.log(defaultValues);
