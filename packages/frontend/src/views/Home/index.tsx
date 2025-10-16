import React from 'react';
import { Button } from '@learn/x-ui';
import './index.css';

import {PageMenu} from './components/PageMenu/PageMenu.tsx'
import {ArticleList} from './components/ArticleList/ArticleList.tsx'


function Home() {
  return (
    <div className="home">
      <div className="home-header">
        <h1 className='xui-h1'>
          Web技术站
        </h1>
        <p className='xui-p'>
          这是一个Web技术站，致力于分享最新的Web技术知识。
        </p>
      </div>
      <div className="home-content flex">
        <div className="home-content-left">
          <PageMenu />
        </div>
        <div className="home-content-right">
          <ArticleList />
        </div>
      </div>
    </div>
  );
}

export default Home;
