import React, { useRef, useEffect, useState } from 'react';
import ServerCard from './components/ServerCard';
import type { Server } from './components/ServerCard';
import './index.css';
import { ServerEditDialog } from './components/ServerEditDialog';
import { ajax } from '@/http/ajax';

const fetchServers = () => {
  return ajax({
    url: 'http://localhost:3000/dontstarve/servers/getAll',
    method: 'GET'
  }).then((response) => response.json());
};

const DontStarve = () => {
  const modalRef = useRef<typeof ServerEditDialog>(null);
  const [servers, setServers] = useState<any[]>([]);
  useEffect(() => {
    fetchServers()
      .then((resp) => {
        if (resp.statusCode === 500) {
          return;
        }
        console.log('resp: ', resp);
        setServers(resp);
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
            key={server.serverDir}
            server={server}
            onUpdate={() => {
              (modalRef.current as any)?.open(server);
            }}
          />
        ))}
        <ServerEditDialog className="dont-starve-content-modal" ref={modalRef} />
      </div>
    </div>
  );
};

export default DontStarve;
