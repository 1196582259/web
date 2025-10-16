import React, { useState, useEffect } from 'react';
import './PageMenu.css'
import {ajax} from '../../../../http/ajax.ts'


const fetchPageMenu = async () => {
  const response = await ajax({
    url: '/api/page-menu',
    method: 'GET',
  });
  const data = await response.json();
  return data;
}

interface PageMenuItem {
  name: string;
  url: string;
}

type PageMenu = PageMenuItem[]

export const PageMenu: React.FC = () => {
  const [pageMenu, setPageMenu] = useState([] as PageMenu);
  useEffect(() => {
    fetchPageMenu().then(data => {
      setPageMenu(data);
    }).catch(error => {
      console.error('获取页面菜单失败:',error);
      const data = [
        {
          name: '文章1',
          url: '/',
        },
        {
          name: '文章2',
          url: '/article/2',
        },
        {
          name: '文章3',
          url: '/article/3',
        },
      ]
      setPageMenu(data);
    })
  }, [])
  return (
    <div className='page-menu'>
      <ul>
        {
          pageMenu.map((item, index) => {
            return (
              <li key={index}>
                <span>{item.name}</span>
              </li>
            )
          })
        }
      </ul>
    </div>
  );
};