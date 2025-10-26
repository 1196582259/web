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
    {
      title: '饥荒',
      url: '/dontStarve',
    }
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
Object.defineProperty(Function.prototype, 'myBind', {
  value: function (thisArg: Function, ...args: any[]) {
    const originalFunc = this;
    if (typeof originalFunc !== 'function') {
      throw new TypeError('Bind must be called on a function');
    }

    const boundFunc = function (this: unknown, ...args2: any[]) {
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




