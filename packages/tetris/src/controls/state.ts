import store from "../store/index.ts";
import { types, rotate } from "../core/Tetromino.ts";
import { createGameInterval, clearGameInterval } from "./timeInterval.ts";


const states = {

  fallIntervalId: Infinity,
  isOver: true,
  isPause: false,

  // 游戏开始
  start() {
    this.isOver = false
    store.dispatch({
      type: 'initNext' // 初始化next，next的初始化是随机的
    })
    this.isOver = false
    store.dispatch({ type: 'changeCur', data: { type: types.T, position: { x: 0, y: 4 } } })
    this.autoFall()
  },
  // 自动下落
  autoFall() {
    if (this.isOver) return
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
    states.clearLine()
  },
  nextAround() {
    const { next, matrix } = store.getState()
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

    for (let i = 0; i < next.type.length; i++) {
      for (let j = 0; j < next.type[i]!.length; j++) {
        if (next.type[i]![j] === 1) {
          if (matrix[i][4 + j] === 1) {
            states.over()
            return
          }
        }
      }
    }
  },
  down() {
    const { cur, matrix } = store.getState()
    const block = cur.type
    const topBlock = Array.from({ length: block[0].length }).fill(-1)
    for (let i = 0; i < block.length; i++) {
      for (let j = 0; j < block[i].length; j++) {
        if (block[i][j] === 1) {
          topBlock[j] = i
        }
      }
    }
    const bottomBlock = Array.from({ length: block[0].length }).fill(20)
    for (let i = cur.position.x + block.length; i < matrix.length; i++) {
      for (let j = cur.position.y; j < cur.position.y + block[0].length; j++) {
        if (matrix[i][j] === 1 && bottomBlock[j - cur.position.y] === 20) {
          bottomBlock[j - cur.position.y] = i
        }
      }
    }
    let min = 20 - block.length
    for (let i = 0; i < topBlock.length; i++) {
      if (bottomBlock[i] === -1 || topBlock[i] === -1) {
        continue
      }
      min = Math.min(min, bottomBlock[i] - topBlock[i] - 1 - cur.position.x) // 两者之间的距离为两者之间的空格数
    }
    if (min === -1) {
      store.dispatch({ type: 'changeCur', data: { type: cur.type, position: { x: 20 - block.length, y: cur.position.y } } })
    } else {
      store.dispatch({ type: 'changeCur', data: { type: cur.type, position: { x: cur.position.x + min, y: cur.position.y } } })
    }
    states.updateMatrix()
    console.log(topBlock, bottomBlock)
  },
  over() {
    clearGameInterval(this.fallIntervalId)
    this.isOver = true
  },
  left() {
    const { cur, matrix } = store.getState()
    if (cur.position.y === 0) {
      return
    }
    for (let i = 0; i < cur.type.length; i++) {
      const trueIndex = cur.type[i].findIndex((val: number) => val === 1)
      if (trueIndex === -1) {
        continue
      } else if (matrix[cur.position.x + i][cur.position.y + trueIndex - 1] === 1) {
        return
      }
    }
    store.dispatch({ type: 'changeCur', data: { type: cur.type, position: { x: cur.position.x, y: cur.position.y - 1 } } })
  },
  right() {
    const { cur, matrix } = store.getState()
    if (cur.position.y + cur.type[0].length === matrix[0].length) {
      return
    }
    for (let i = 0; i < cur.type.length; i++) {
      const trueIndex = cur.type[i].findLastIndex((val: number) => val === 1)
      if (trueIndex === -1) {
        continue
      } else if (matrix[cur.position.x + i][cur.position.y + trueIndex + 1] === 1) {
        return
      }
    }
    store.dispatch({ type: 'changeCur', data: { type: cur.type, position: { x: cur.position.x, y: cur.position.y + 1 } } })
  },
  clearLine() {
    const { matrix } = store.getState()
    let newMatrix = matrix.filter((row: number[]) => row.includes(0))
    newMatrix = Array.from({ length: 20 - newMatrix.length }).fill(Array.from({ length: 10 }).fill(0)).concat(newMatrix)
    store.dispatch({ type: 'MATRIX', data: newMatrix })
  },
  rotate() {
    const { cur, matrix } = store.getState()
    const newType = rotate(cur.type, 1)
    let {x, y} = cur.position
    const overX = newType.length + cur.position.x - 20 > 0 ? newType.length + cur.position.x - 20 : 0
    const overY = newType[0]!.length + cur.position.y - 10 > 0 ? newType[0]!.length + cur.position.y - 10 : 0
    x -= overX, y -=overY
    for (let i = 0; i < newType.length; i++) {
      for (let j = 0; j < newType[i]!.length; j++) {
        if (newType[i]![j] === 1) {
          if (matrix[x + i][y + j] === 1) {
            return
          }
        }
      }
    }
    store.dispatch({
      type: 'changeCur', data: {
        type: newType, position: {
          x,
          y
        }
      }
    })
  }
}


export default states