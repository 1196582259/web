
export abstract class Tetromino {
  rotate= () => {
    console.log('12321')
  };
  move = (direction: number) => {
    console.log('move')
  }
}
export const types = {
  I: [
    [1, 1, 1, 1],
  ],
  J: [
    [1, 0, 0],
    [1, 1, 1],
  ],
  L: [
    [0, 0, 1],
    [1, 1, 1],
  ],
  O: [
    [1, 1],
    [1, 1],
  ],
  S: [
    [0, 1, 1],
    [1, 1, 0],
  ],
  T: [
    [0, 1, 0],
    [1, 1, 1],
  ],
  Z: [
    [1, 1, 0],
    [0, 1, 1],
  ],



}


const randomRound = (arr:Array<number|string>) => {
  if(arr.length === 0) {
    return 0
  }

  const random = Math.floor(Math.random() * arr.length)
  return arr[random]
}

export const rotate = (type: Array<Array<number>>, rotate: number) => {
  if(rotate === 1) {
    const rows = type.length
    const cols = type[0]!.length
    const newType = new Array(cols).fill(0).map(() => new Array(rows).fill(0))
    for(let i = 0; i < rows; i++) {
      for(let j = 0; j < cols; j++) {
        newType[j]![rows - i - 1] = type[i]![j]
      }
    }

    return newType
  } else if(rotate === 2) {
    const rows = type.length
    const cols = type[0]!.length
    const newType = new Array(cols).fill(0).map(() => new Array(rows).fill(0))
    for(let i = 0; i < rows; i++) {
      for(let j = 0; j < cols; j++) {
        newType[cols - j - 1]![rows - i - 1] = type[i]![j]
      }
    }
    return newType
  } else if(rotate === 3) {
    const rows = type.length
    const cols = type[0]!.length
    const newType = new Array(cols).fill(0).map(() => new Array(rows).fill(0))
    for(let i = 0; i < rows; i++) {
      for(let j = 0; j < cols; j++) {
        newType[cols - j - 1]![i] = type[i]![j]
      }
    }
    return newType
  }
  return type

}


export const getRandomType = () => {
  const type = randomRound(Object.keys(types)) as keyof typeof types
  return types[type]!
}
