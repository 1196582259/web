export const ajax = ({ url, method = 'GET', data = {}, headers = {} }) => {
  let body = undefined;
  if (method === 'GET') {
    let body = undefined;
  }
  if (method === 'GET') {
    url = `${url}?${new URLSearchParams(data)}`;
  } else {
    body = JSON.stringify(data);
  }
  return fetch(url, {
    method,
    body,
    headers: {
      'Content-Type': 'application/json',
      ...headers
    }
  });
};
