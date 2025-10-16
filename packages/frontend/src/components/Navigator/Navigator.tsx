import React from 'react';
import { Router } from '../../routerJs/ReactRouterDOM/index';

import { Button } from '@learn/x-ui';

const router = new Router()

interface ListItem {
    title: string;
    url: string
}

type List = ListItem[] | []

export function Navigator(props: { style?: React.CSSProperties, list: List }) {
  const {style, list = []} = props
  return (
    <div className="navigator" style={style}>
      {list.map((item) => (
        <Button key={item.title} variant="text" onClick={() => router.push(item.url)}>
          {item.title}
        </Button>
      ))}
    </div>
  );
}
