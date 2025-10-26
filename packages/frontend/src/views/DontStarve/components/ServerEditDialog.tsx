import { Modal } from '@learn/x-ui';

import { useForm } from '@mantine/form';
import { Input, TextInput, MantineProvider, Switch, Checkbox } from '@mantine/core';
import { DatePickerInput } from '@mantine/dates';
import React, { useState, forwardRef, useRef, useImperativeHandle } from 'react';
import type { DontStarveServerData } from '@/data/servers.ts';
import { createDefault } from '../../../../utils/createDefaultValue';
const initialValues: Omit<DontStarveServerData, 'id'> = {
  serverDir: '',
  config: {
    network: {
      cluster_cloud_id: '', // 服务器ID
      cluster_name: '', // 服务器名称
      cluster_description: '', // 服务器描述
      cluster_language: '', // 服务器语言
      cluster_password: '', // 服务器密码
      lan_only_cluster: false, // 仅允许本地连接
      offline_cluster: false // 允许离线连接
    },
    gameplayer: {
      game_mode: 'survival', // 游戏模式 生存|无尽|荒野|创造
      max_players: 0, // 最大玩家数
      pause_when_empty: false, // 当无人时暂停游戏
      pvp: false // 允许PvP
    },
    shard: {
      bind_ip: '', // 绑定IP
      cluster_key: '', // 集群密钥
      master_ip: '', // 主服务器IP
      master_port: 0, // 主服务器端口
      shard_enabled: false // 是否启用分片
    },
    misc: {
      console_enabled: false // 是否启用控制台
    }
  }
};

const defaultValues = createDefault<DontStarveServerData>();
console.log(defaultValues);

// 定义 ModalRef 类型（示例）
interface ModalRef {
  close: () => void;
  open: () => void;
  // 其他需要通过 ref 暴露的方法
}
export const ServerEditDialog: React.FC<{ className?: string, ref?: any }> = forwardRef((props, ref) => {
  const form = useForm({
    initialValues
  });

  useImperativeHandle(ref, () => ({
    open: (server: DontStarveServerData) => {
      form.setValues(server);
      debugger;
      modalRef.current?.open();
    },
    close: () => modalRef.current?.close()
  }));
  const modalRef = useRef<ModalRef>(null);
  return (
    <MantineProvider>
      <Modal className={props.className} ref={modalRef}>
        <form
          onSubmit={form.onSubmit((values: typeof form.values) => {
            form.setValues(values);
          })}
        >
          <TextInput label="title" placeholder="Server Name" key={form.key('network.cluster_name')} {...form.getInputProps('network.cluster_name')} />
          <TextInput label="ip" placeholder="Server IP" key={form.key('ip')} {...form.getInputProps('ip')} />
          <TextInput label="port" placeholder="Server Port" key={form.key('port')} {...form.getInputProps('port')} />
          <DatePickerInput
            label="lastRunTime"
            placeholder="Last Run Time"
            key={form.key('lastRunTime')}
            {...form.getInputProps('lastRunTime')}
          />
          <TextInput
            label="archivePath"
            placeholder="Archive Path"
            key={form.key('archivePath')}
            {...form.getInputProps('archivePath')}
          />
        </form>
      </Modal>
    </MantineProvider>
  );
});
