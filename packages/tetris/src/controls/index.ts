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
  if (action === 'Space') {
    if (states.isOver) {
      states.start()
    } else if (states.isPause) {
      states.isPause = false
      states.autoFall()
    } else {
      states.isPause = true
      clearInterval(states.fallIntervalId)
    }
  }
  if (states.isOver) {
    return
  } else if (action === 'ArrowDown') {
    clearInterval(states.fallIntervalId)
    states.down()
    states.nextAround()
    states.autoFall()
  } else if (action === 'ArrowLeft') {
    states.left()
  } else if (action === 'ArrowRight') {
    states.right()
  } else if (action === 'ArrowUp') {
    states.rotate()
  }
}


window.addEventListener('keydown', keyDown, true)
// window.addEventListener('keyup', keyUp, true)


