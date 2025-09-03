import React from "react";
import { Tmp, types } from "../core/Tetromino.ts";

export function BoardView(props: { children: React.ReactNode }) {

  const map = new Map<string, boolean>()
  const blockTypes = Array<Array<Array<number>>>()
  Object.keys(types).forEach((key) => {
    blockTypes.push(types[key as keyof typeof types])
  })
  console.log(blockTypes)
  

  return (
    <div style={{ display: 'flex' }}>
      <AuthorInfo></AuthorInfo>
      <div style={{ display: 'flex', background: 'rgb(239,204,25)', borderRadius: '10px', flexDirection: 'column', height: '80vh', width: '40vh' }}>
        {/* {blockTypes.map((type, index) => {

          let x = 0, y = 0;
          let count = 0;
          while(true && count < 10) {
            count++;
            x = Math.floor(Math.random() * 9)
            y = Math.floor(Math.random() * 9)
            const x_start = Math.floor(x / 4)
            const y_start = Math.floor(y / 4)
            const str = x_start.toString().concat(y_start.toString())
            if(map.has(str)){
                continue
            } else {
              map.set(str, true)
              break;
            }
          }
          return <BlockView key={index} type={type} position={{x: x, y: y}} />

        })} */}
        {props.children}
      </div>
    </div>
  );
}

function BlockView(props: { type: Array<Array<number>>, position: { x: number, y: number } }) {
  const { type, position } = props;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', position: 'absolute', transform: `translateX(${props.position.x * 2}vh) translateY(${props.position.y * 2}vh)` }}>
      {type.map((row, rowIndex) => (
        <div key={rowIndex} style={{ display: 'flex', flexDirection: 'row' }}>
          {row.map((cell, colIndex) => (
            <div key={`${rowIndex}-${colIndex}`} style={{ display: 'flex', flexDirection: 'row', height: '2vh', width: '2vh' }}>
              {cell === 1 ? <div style={{ background: 'rgb(124, 121, 103)', height: '100%', width: '100%', border: '1px solid #fff' }}></div> : null}

            </div>
          ))}
        </div>
      ))}
    </div>
  )
}


export function AuthorInfo() {
  return (
    <div>
      <h1>Author Info</h1>
      <div>
        <p>Name: 123</p>
        <p>Email: 123@qq.com</p>
      </div>
    </div>
  )
}

