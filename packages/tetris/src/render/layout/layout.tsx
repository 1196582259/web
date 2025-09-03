import React from 'react';


export function FlexLayout(props: { children: React.ReactNode }) {
  return (
    <div style={{ display: 'flex' }}>
      {props.children}
    </div>
  );
}

