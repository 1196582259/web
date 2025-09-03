// import { Reducer } from "react";



const actionType = {
  MATRIX: 'MATRIX'
}
const initState = Array.from({ length: 20 }).map(() => {
  return Array.from({ length: 10 }).map(() => {
    return 0
  })
})

export default function matrixReducer(state = initState, action: { type: string, data: any }) {
  switch (action.type) {
    case actionType.MATRIX:
      debugger
      return action.data
    default:
      return state
  }
}