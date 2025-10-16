import React, { useState, useEffect } from 'react';
import './ArticleList.css';
import { ajax } from '../../../../http/ajax.ts';

interface Article {
  id: number;
  title: string;
  content: string;
  createTime: string;
  updateTime: string;
}

const fetchArticleList = async () => {
  const response = await ajax({
    url: '/api/article',
    method: 'GET'
  });
  const data = await response.json();
  return data;
};

export const ArticleList = () => {
  const [articleList, setArticleList] = useState([] as Article[]);
  useEffect(() => {
    fetchArticleList()
      .then((data) => {
        setArticleList(data);
      })
      .catch((error) => {
        const data = [
          {
            id: 1,
            title: '文章1',
            content: '这是文章1的内容',
            createTime: '2023-01-01',
            updateTime: '2023-01-01'
          },
          {
            id: 2,
            title: '文章2',
            content: '这是文章2的内容',
            createTime: '2023-01-02',
            updateTime: '2023-01-02'
          },
          {
            id: 3,
            title: '文章3',
            content: '这是文章3的内容',
            createTime: '2023-01-03',
            updateTime: '2023-01-03'
          }
        ];
        setArticleList(data);
        console.error('获取文章列表失败:', error);
      });
  }, []);

  return (
    <div className="article-list">
      <ul>
        {articleList.map((item, index) => {
          return (
            <li key={index}>
              <span>{item.title}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
};
