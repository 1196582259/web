import routerParser from '../routerParser/index.ts';


const hashRouter = () => {
  window.addEventListener('hashchange', (e, ...args) => {
    console.log('hashchange', window.location.hash, e, args)
    const hash = routerParser('hash');
  })
  window.addEventListener('DOMContentLoaded', (e, ...args) => {
    console.log('DOMContentLoaded', window.location.hash, e, args)
  })
}

export default hashRouter