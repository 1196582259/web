// 当前正在下落的方块

import type { Action } from "redux"
import { curType } from "../data/matrix/index.ts"

const curReducer = (state:curType = {type: [], position: {x: 0, y: 0}}, action: Action) => {
  switch (action.type) {
    case 'changeCur':
      return action.data
    default:
      return state
  }
}

export default curReducer