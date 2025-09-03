import React from 'react'

import './index.scss'

import { curType, matrixType } from '../../data/matrix/index.ts'

interface MatrixProps {
  matrix?: matrixType,
  cur?: curType,
  isOver: boolean
}

export default class Matrix extends React.Component<MatrixProps> {
  constructor(props: MatrixProps) {
    super(props)
    this.state = {
      matrix: Array.from({ length: 20 }).map(() => {
        return Array.from({ length: 10 }).map(() => {
          return 0
        })
      })
    } as MatrixProps
  }

  // props更新时触发
  override UNSAFE_componentWillReceiveProps(nextProps: MatrixProps) {
    const over = this.over()
  }

  getRenderMatrix(props: MatrixProps = this.props): matrixType {
    const {cur, matrix} = props
    console.log(cur?.position)
    let result = [[]] as matrixType
    if(matrix) {
      result = JSON.parse(JSON.stringify(matrix))
    }
    debugger
    if(cur) {
      const {position: {x, y}, type} = cur
      type.forEach((row, rowIndex) => {
        row.forEach((val, colIndex) => {
          const newX = x + rowIndex
          const newY = y + colIndex
          if(newX < 0 || newX >= 20 || newY < 0 || newY >= 10) {
            return
          }
          if(val === 1) {
            result[newX]![newY]! = 1
          }
        })
      })
    }
    return result
  }
  over() {
    const matrix = this.getRenderMatrix()
    this.setState({
      matrix
    })
    
  }
  override render() {
    const matrix = this.state.matrix

    return (
      <div className="matrix">
        {matrix.map((row: number[], rowIndex: number) => {
          return row.map((val: number, colIndex: number) => {
            return (
              <b
                key={rowIndex + '-' + colIndex}
                className={
                  val === 1 ? 'active' : ''
                }
              ></b>
            )
          })
        })}
        {/* {Array.from({ length: 20 }).map((_, rowIndex) => {
          return (
            <p key={rowIndex}>
              {Array.from({ length: 10 }).map((_, colIndex) => {
                return (
                  <b
                    key={rowIndex + '-' + colIndex}
                    className={
                      rowIndex + '-' + colIndex === '0-0' ? 'active' : ''
                    }
                  ></b>
                )
              })}
            </p>
          )
        })} */}
      </div>
    )
  }
}
