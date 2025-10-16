import React, { useRef, useEffect, useState } from 'react';
import ServerCard from './components/ServerCard.tsx';
import type { Server } from './components/ServerCard.tsx';
import './index.css';
import { ServerEditDialog } from './components/ServerEditDialog.tsx';
import { ajax } from '@/http/ajax.ts';

const fetchServers = () => {
  return ajax({
    url: 'http://localhost:3000/dontstarve/servers/getAll',
    method: 'GET'
  }).then((response) => response.json());
};

type test = {
  id: number | undefined;
  name: string;
  ip: string;
  port: number;
  password: string;
};

const a = {
  id: 1,
  proto: 'proto'
};
const b = Object.create(a);
b.ownProp = 'ownProp';
Object.defineProperty(b, 'hhh', {
  value: 1,
  writable: true,
  enumerable: false,
  configurable: true
});
const getKeys = (obj: test) => {
  const result = [];

  for (let key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      result.push(key);
    }
    // result.push(key);
  }
  return result;
};
const symbol1 = Symbol('12212');
b[symbol1] = 'symbol1';
console.log('b: ', getKeys(b));
console.log('b:', Object.keys(b));
console.log('b: ', Object.getOwnPropertyNames(b));
console.log('b: ', Reflect.ownKeys(b));
const DontStarve = () => {
  const modalRef = useRef<typeof ServerEditDialog>(null);
  const [servers, setServers] = useState<any[]>([]);
  useEffect(() => {
    fetchServers()
      .then((servers) => {
        console.log(servers);
        setServers(servers);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);
  return (
    <div className="dont-starve">
      <h1>Don't Starve</h1>

      <div className="dont-starve-content">
        {servers.map((server: Server) => (
          <ServerCard
            className="dont-starve-content-server"
            key={server.id}
            server={server}
            onUpdate={() => {
              modalRef.current?.open(server);
            }}
          />
        ))}
        <ServerEditDialog ref={modalRef} className="dont-starve-content-modal" />
      </div>
    </div>
  );
};

export default DontStarve;
