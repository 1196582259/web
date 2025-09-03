import store from "../store/index.ts";
import { types } from "../core/Tetromino.ts";
import { createGameInterval, clearGameInterval } from "./timeInterval.ts";

const states = {

  fallIntervalId: Infinity,

  // 游戏开始
  start() {
    store.dispatch({
      type: 'initNext' // 初始化next，next的初始化是随机的
    })
    store.dispatch({ type: 'changeCur', data: { type: types.T, position: { x: 0, y: 4 } } })
    this.autoFall()
  },
  // 自动下落
  autoFall() {
    const _this = this
    // 检测下落碰撞
    const checkFallCollision = (next: any, matrix: any) => {
      const { x, y } = next.position
      const { type } = next
      if (next.position.x + type.length > matrix.length) {
        return true
      }
      for (let i = 0; i < type.length; i++) {
        for (let j = 0; j < type[i].length; j++) {
          if (type[i][j] === 1 && matrix[x + i][y + j] !== 0) {
            return true
          }
        }
      }

      return false
    }
    this.fallIntervalId = createGameInterval([() => {
      const { cur, matrix } = store.getState()
      const next = {
        ...cur,
        position: {
          x: cur.position.x + 1,
          y: cur.position.y
        }
      }
      const result = checkFallCollision(next, matrix)
      if (result === true) {
        states.updateMatrix(JSON.parse(JSON.stringify(cur)))
        clearGameInterval(states.fallIntervalId)
        states.nextAround()
        states.autoFall()
        // const {matrix} = store.getState()
        return
      } else {
        store.dispatch({ type: 'changeCur', data: { type: cur.type, position: { x: cur.position.x + 1, y: cur.position.y } } })
      }
    }], 1000)
  },
  // 更新矩阵
  updateMatrix(cur) {
    let { matrix } = store.getState()
    const { x, y } = cur.position
    const { type } = cur
    const newMatrix = JSON.parse(JSON.stringify(matrix))
    type.forEach((row, rowIndex) => {
      row.forEach((val, colIndex) => {
        if (val === 1) {
          newMatrix[x + rowIndex][y + colIndex] = 1
        }
      })
    })
    store.dispatch({ type: 'MATRIX', data: newMatrix })
    matrix = store.getState().matrix
  },
  nextAround() {
    const { next } = store.getState()
    store.dispatch({
      type: 'changeCur',
      data: {
        type: next.type,
        position: {
          x: 0,
          y: 4
        }
      }
    })
    store.dispatch({
      type: 'initNext' // 初始化next，next的初始化是随机的
    })
  }
}


export default states