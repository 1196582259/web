import matrix from './matrix.ts'
import cur from './cur.ts'
import next from './next.ts'

import { combineReducers } from 'redux'

const rootReducer = combineReducers({
  matrix,
  cur,
  next
})

export default rootReducer
