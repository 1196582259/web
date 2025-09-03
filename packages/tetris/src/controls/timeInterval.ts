

export const createGameInterval = (callbacks: Function[], interval: number) => {
  return setInterval(() => {
    callbacks.forEach(callback => {
      callback()
    })
  }, interval)
}
export const clearGameInterval = (intervalId: number) => {
  clearInterval(intervalId)
}