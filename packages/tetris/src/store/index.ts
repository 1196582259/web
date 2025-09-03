import { createStore, applyMiddleware } from 'redux'
import rootReducer from '../reducer/index.ts';

const store = createStore(rootReducer);
export default store 