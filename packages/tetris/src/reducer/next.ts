// 当前正在下落的方块

import type { Action } from "redux"
import { curType } from "../data/matrix/index.js"
import {getRandomType} from '../core/Tetromino.ts'

const nextReducer = (state:curType = {type: [], position: {x: 0, y: 0}}, action: Action) => {
  switch (action.type) {
    case 'initNext':
      return {
        type: getRandomType(),
        position: {
          x: 0,
          y: 0
        }
      }
    default:
      return state
  }
}

export default nextReducer