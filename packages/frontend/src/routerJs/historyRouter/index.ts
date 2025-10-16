

const historyRouter = () => {
  window.addEventListener('popstate', () => {
    console.log('popstate', window.location.pathname)
  })
}

export default historyRouter