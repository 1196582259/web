import React, { type HTMLAttributeAnchorTarget } from 'react';
import { Card, Button, Switch } from '@learn/x-ui';
import './ServerCard.css'
const ServerCardHeader = ({ title, onClick }: { title: string; onClick?: () => void }) => {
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


export type Server = {
  id: number;
  title: string;
  ip: string;
  port: number;
  hasCave?: boolean;
  lastRunTime?: number;
  archivePath?: string;
}

type ServerCardComponentProps = {
  server: Server;
  onUpdate?: () => void;
}

type ServerCardProps = ServerCardComponentProps & Omit<React.ComponentPropsWithoutRef<'div'>, keyof ServerCardComponentProps>

const ServerCard = ({ server, onUpdate, ...rest }: ServerCardProps) => {
  const [checked, setChecked] = React.useState(false);
  return (
    <div className={`server-card ${rest.className || ''}`} {...rest}>
      <Card
        title={server.title}
        width="600"
        header={<ServerCardHeader title={server.title} onClick={onUpdate} />}
        footer={
          <ServerCardFooter>
            <Switch checked={checked} onChange={(e:React.ChangeEvent<HTMLInputElement>) => setChecked(e.target.checked)} />
          </ServerCardFooter>
        }
      >
        <p>IP: {server.ip}</p>
        <p>Port: {server.port}</p>
        <p>Has Cave: {server.hasCave ? 'Yes' : 'No'}</p>
        <p>Last Run Time: {server.lastRunTime ? new Date(server.lastRunTime).toLocaleString() : 'Never'}</p>
        <p>Archive Path: {server.archivePath || 'N/A'}</p>
      </Card>
    </div>
  );
};
export default ServerCard;
