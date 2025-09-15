import React from 'react';
import {createRoot} from 'react-dom/client';
import {FlexLayout} from './render/layout/layout.tsx';
import { BoardView, AuthorInfo } from './render/BoardView.tsx';
// import { GameView } from './render/GameView.tsx';
import GameView from './render/GameView.tsx';
import store  from './store/index.ts';
import { Provider } from 'react-redux';
import './render/index.css'
import states from './controls/state.ts'
import './controls/index.ts'


store.subscribe(() => {
  // console.log(store.getState());
})

const root = createRoot(document.getElementById('app') as HTMLElement);

root.render(<App />);
function App() {
  return (
    <Provider store={store}>
    <FlexLayout>
      <BoardView>
        <GameView></GameView>
      </BoardView>
    </FlexLayout>
    </Provider>
  )
}


