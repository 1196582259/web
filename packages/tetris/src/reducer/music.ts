// 是否播放音乐

import type { Action } from "redux"

const musicReducer = (state: boolean = false, action: Action) => {
  switch (action.type) {
    case 'MUSIC':
      return action.data
    default:
      return state
  }
}

export default musicReducer
