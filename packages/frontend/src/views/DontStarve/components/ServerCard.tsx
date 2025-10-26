import React, { type HTMLAttributeAnchorTarget } from 'react';
import { Card, Button, Switch } from '@learn/x-ui';
import './ServerCard.css'
import {type DontStarveServerData} from '@/data/servers'

const ServerCardHeader = ({ title, onClick }: { title?: string; onClick?: (() => void) | undefined }) => {
  return <div className="xui-searver-card-header">
    <div>{title}</div>
    <Button variant="text" onClick={() => {
      onClick && onClick()
    }}>修改</Button>
  </div>;
};

const ServerCardFooter = ({ children }: { children: React.ReactNode }) => {
  return <div className="xui-searver-card-footer">{children}</div>;
};


export type Server = DontStarveServerData

type ServerCardComponentProps = {
  server: DontStarveServerData;
  onUpdate?: () => void;
}

type ServerCardProps = ServerCardComponentProps & Omit<React.ComponentPropsWithoutRef<'div'>, keyof ServerCardComponentProps>

const ServerCard = ({ server, onUpdate, ...rest }: ServerCardProps) => {
  const [checked, setChecked] = React.useState(false);
  const  {misc,  network,  shard, gameplayer}  =  server.config
  return (
    <div className={`server-card ${rest.className || ''}`} {...rest}>
      <Card
        title={network?.cluster_name}
        width="600"
        header={<ServerCardHeader title={'12'} onClick={onUpdate} />}
        footer={
          <ServerCardFooter>
            <Switch checked={checked} onChange={(e:React.ChangeEvent<HTMLInputElement>) => setChecked(e.target.checked)} />
          </ServerCardFooter>
        }
      >
        <p>IP: {shard?.master_ip}</p>
        <p>Port: {shard?.master_port}</p>
        {/* <p>Has Cave: {server.hasCave ? 'Yes' : 'No'}</p> */}
        {/* <p>Last Run Time: {server.lastRunTime ? new Date(server.lastRunTime).toLocaleString() : 'Never'}</p> */}
        <p>Archive Path: {server.serverDir || 'N/A'}</p>
      </Card>
    </div>
  );
};
export default ServerCard;
