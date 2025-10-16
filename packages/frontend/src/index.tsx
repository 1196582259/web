import { createRoot } from 'react-dom/client';
import React from 'react';
import hashRouter from '@/routerJs/hashRouter';
import historyRouter from '@/routerJs/historyRouter';
import { RouterProvider } from './routerJs/ReactRouterDOM';
import router from './router';
import { Navigator } from './components/Navigator/Navigator';
import './style/layout.css';
import './index.css';

import { MantineProvider } from '@mantine/core';
import '@mantine/core/styles.css';
import '@mantine/dates/styles.css';

import { MyPromise } from '../utils/myPromise.ts';


const b = new MyPromise((resolve, reject) => {
  resolve(123)
  // setTimeout(() => {
  //   console.log('constructor myPromise')
  //   resolve(123)
  // }, 2000)
}).then(value => {
  console.log('value1', value)
  return value+'!'
})

b.then((value) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log('value2', value)
      resolve(value+'!!')
    }, 1000)
  })
}).then(value => {
  console.log('value4', value)
})

function App() {
  const list = [
    {
      title: '首页',
      url: '/',
    },
    {
      title: '关于',
      url: '/about',
    },
  ]
  return (
    <MantineProvider>
      <div>
        <Navigator list={list} />
        <RouterProvider router={router} />
      </div>
    </MantineProvider>
  );
}
const root = createRoot(document.getElementById('app') as HTMLElement);

root.render(<App />);
hashRouter();
historyRouter();
console.log(11);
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




