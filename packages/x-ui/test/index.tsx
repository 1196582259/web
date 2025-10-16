import React from "react";
import { createRoot } from 'react-dom/client';
import { Button } from '../src';

function App() {
  return (
    <div style={{ padding: '20px' }}>
      <h1>X-UI 组件库测试</h1>
      <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
        <Button>默认按钮</Button>
        <Button variant="primary">主要按钮</Button>
        <Button variant="secondary">次要按钮</Button>
        <Button variant="outline">描边按钮</Button>
        <Button variant="text">文本按钮</Button>
      </div>
      <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
        <Button size="small">小按钮</Button>
        <Button size="medium">中按钮</Button>
        <Button size="large">大按钮</Button>
      </div>
      <div style={{ marginTop: '20px' }}>
        <Button disabled>禁用按钮</Button>
      </div>
    </div>
  );
}

const root = createRoot(document.getElementById('app')!);
root.render(<App />);
