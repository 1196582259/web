import store from "../store/index.ts";
import { types } from "../core/Tetromino.ts";
import { createGameInterval, clearGameInterval } from "./timeInterval.ts";

const states = {

  fallIntervalId: Infinity,
  isOver: true,
  isPause: false,

  // 游戏开始
  start() {
    store.dispatch({
      type: 'initNext' // 初始化next，next的初始化是随机的
    })
    this.isOver = false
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
        states.updateMatrix()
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
  updateMatrix() {
    let { matrix, cur } = store.getState()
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
  },
  down() {
    const { cur, matrix } = store.getState()
    const block = cur.type
    const topBlock = Array.from({length: block[0].length}).fill(-1)
    for(let i = 0; i < block.length; i++) {
      for(let j = 0; j < block[i].length; j++) {
        if(block[i][j] === 1) {
          topBlock[j] = i
        }
      }
    }
    const bottomBlock = Array.from({length: block[0].length}).fill(-1)
    for(let i = cur.position.x + block.length; i < matrix.length; i++) {
      for(let j = cur.position.y; j < cur.position.y + block[0].length; j++) {
        if(matrix[i][j] === 1 && bottomBlock[j - cur.position.y] === -1) {
          bottomBlock[j - cur.position.y] = i
        }
      }
    }
    let max = -1
    for(let i = 0; i < topBlock.length; i++) {
      if(bottomBlock[i] === -1 || topBlock[i] === -1) {
        continue
      }
      max = Math.max(max, bottomBlock[i] - topBlock[i])
    }
    if(max === -1) {
      store.dispatch({ type: 'changeCur', data: { type: cur.type, position: { x: 20 - block.length, y: cur.position.y } } })
    } else {
      store.dispatch({ type: 'changeCur', data: { type: cur.type, position: { x: cur.position.x + max - 1 - block.length, y: cur.position.y } } })
    }
    states.updateMatrix()
    console.log(topBlock, bottomBlock)
  }
}


export default states