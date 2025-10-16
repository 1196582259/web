import React from "react";
import Matrix from "./matrix/index.tsx";
import { connect } from 'react-redux'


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

  override componentDidMount() {
  }

  override componentWillUnmount() {
  }

  override render() {
    return (
      <div>
        <h1>Game View</h1>
        <div style={{}}>
          <Matrix
            cur={this.props.cur}
          ></Matrix>
        </div>
      </div>
    )
  }
}

export default connect((state) => ({
  cur: state.cur,
  rows: state.rows,
  cols: state.cols,
  matrix: state.matrix
}))(GameView)
