import states from "./state.ts"; 

const keyboard = {
  37: 'left',
  38: 'rotate',
  39: 'right',
  40: 'down',
  32: 'space',
  83: 's',
  82: 'r',
  80: 'p',
};


const keyDown = (e: KeyboardEvent) => {
  const action = e.code
  if(action === 'Space') {
    if(states.isOver) {
      states.start()
    } else if(states.isPause) {
      states.isPause = false
      states.autoFall()
    } else {
      states.isPause = true
      clearInterval(states.fallIntervalId)
    }
  } else if(action === 'ArrowDown') {
    states.down()
  }
}


window.addEventListener('keydown', keyDown, true)
// window.addEventListener('keyup', keyUp, true)


