import React from 'react';
import { createRoot } from 'react-dom/client';
import { FlexLayout } from './render/layout/layout.tsx';
import { BoardView, AuthorInfo } from './render/BoardView.tsx';
import GameView from './render/GameView.tsx';
import store from './store/index.ts';
import { Provider } from 'react-redux';
import './render/index.css'
import './controls/index.ts'
// 导入我们的音乐模块
import music from './unit/music.ts';
// 导入音频文件
import musicFile from '../resource/music.mp3';

store.subscribe(() => {
  // console.log(store.getState());
})

const root = createRoot(document.getElementById('app') as HTMLElement);

root.render(<App />);
function App() {
  return (
    <Provider store={store}>
      {/* 使用导入的音频文件 */}
      <audio id="background-music" src={musicFile} loop>
       </audio>
      <FlexLayout>
        <BoardView>
          <GameView></GameView>
        </BoardView>
      </FlexLayout>
      {/* 添加一个简单的音乐控制按钮 */}
      <div style={{
        position: 'fixed',
        bottom: '20px',
        right: '20px',
        zIndex: 1000
      }}>
        <button 
          onClick={() => {
            // 使用Web Audio API播放音乐（推荐方式）
            console.log('尝试使用Web Audio API播放音乐');
            music.start();
          }}
          style={{
            padding: '8px 16px',
            cursor: 'pointer',
            borderRadius: '4px',
            border: '1px solid #ccc',
            backgroundColor: '#fff'
          }}
        >
          音乐控制
        </button>
      </div>
    </Provider>
  )
}


