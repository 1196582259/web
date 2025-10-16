import { Modal } from '@learn/x-ui';

import { useForm } from '@mantine/form';
import { Input, TextInput, MantineProvider, Switch, Checkbox } from '@mantine/core';
import {DatePickerInput} from '@mantine/dates';
import React, { useState, forwardRef, useRef, useImperativeHandle } from 'react';
import {type Server} from '@/views/DontStarve/components/ServerCard.tsx';

const initialValues: Omit<Server, 'id'> = {
  title: '',
  ip: '',
  port: 0,
  hasCave: false,
  lastRunTime: 0,
  archivePath: ''
}

export const ServerEditDialog: React.FC = forwardRef((props, ref) => {
  const form = useForm({
    initialValues
  });

  useImperativeHandle(ref, () => ({
    open: (server: Server) => {
      form.setValues(server);
      debugger
      modalRef.current?.open();
    },
    close: () => modalRef.current?.close()
  }));
  const modalRef = useRef<Modal>(null);
  return (
    <MantineProvider>
    <Modal ref={modalRef}>
      <form
        onSubmit={form.onSubmit((values: typeof form.values) => {
          form.setValues(values);
        })}
        >
          <TextInput label="title" placeholder="Server Name" key={form.key('title')} {...form.getInputProps('title')} />
          <TextInput label="ip" placeholder="Server IP" key={form.key('ip')} {...form.getInputProps('ip')} />
          <TextInput label="port" placeholder="Server Port" key={form.key('port')} {...form.getInputProps('port')} />
          <Checkbox label="hasCave" mt="sm" placeholder="Has Cave" {...form.getInputProps('hasCave')} checked={form.values.hasCave} />
          <DatePickerInput label="lastRunTime" placeholder="Last Run Time" key={form.key('lastRunTime')} {...form.getInputProps('lastRunTime')} />
          <TextInput label="archivePath" placeholder="Archive Path" key={form.key('archivePath')} {...form.getInputProps('archivePath')} />
        </form>
    </Modal>
    </MantineProvider>
  );
});
