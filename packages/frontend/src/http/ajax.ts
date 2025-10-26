export const ajax = ({
  url,
  method = 'GET',
  data = {},
  headers = {}
}: {
  url: string;
  method?: string;
  data?: Record<string, any>;
  headers?: Record<string, string>;
}) => {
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
    headers: {
      'Content-Type': 'application/json',
      ...headers
    }
  });
};
