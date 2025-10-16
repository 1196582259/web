Object.defineProperty(Function.prototype, 'myBind', {
  value: function (thisArg: Function, ...args: any[]) {
    const originalFunc = this;
    if (typeof originalFunc !== 'function') {
      throw new TypeError('Bind must be called on a function');
    }

    const boundFunc = function (...args2: any[]) {
      const totalArgs = [...args, ...args2];
      if (this instanceof boundFunc) {
        // 作为构造函数调用时，this 指向实例对象
        return new originalFunc(...totalArgs);
      }
      return originalFunc.apply(thisArg, [...args, ...args2]);
    };

    return boundFunc;
  }
});

const func = function (this: any, a: number, b: number) {
  return this.a + a + b;
};

const funcBind = func.myBind({ a: 1 });
console.log(funcBind(2, 3)); // 6


export default {
  funcBind,
};
