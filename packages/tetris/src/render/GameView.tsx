import React from "react";
import Matrix from "./matrix/index.tsx";
import {connect} from 'react-redux'


interface GameViewProps {
  cur: any;
  rows: number;
  cols: number;
  matrix: number[]
}

export class GameView extends React.Component<GameViewProps> {
  intervalId: number = 0

  constructor(props: GameViewProps) {
    super(props)
    this.state = {
      cur: props.cur, // 当前掉落的方块
      matrix: props.matrix
    }
  }

  override UNSAFE_componentWillReceiveProps(nextProps: GameViewProps) {
    this.state = {
      cur: nextProps.cur,
      matrix: nextProps.matrix
    }
  }


  override componentDidMount() {
  }

  override componentWillUnmount() {
  }

  override render() {
    const { isOver, cur, matrix } = this.state
    return (
      <div>
        <h1>Game View</h1>
        <div style={{}}>
          <Matrix 
            cur={cur}
            matrix={matrix}
            isOver={isOver}
          ></Matrix>
        </div>
      </div>
    )
  }
}

const mapStateProps = (state) => {
  return {
    cur: state.cur,
    matrix: state.matrix
  }
}

export default connect(mapStateProps)(GameView)