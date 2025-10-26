import React, { lazy } from 'react';

import hashRouter from '../hashRouter/index.js';

interface RouterProviderProps {
  children?: React.ReactNode;
}

const AsyncComponent = lazy(() => {
  return import('./tmp');
});

class RouterProvider extends React.Component<RouterProviderProps> {
  constructor(props: RouterProviderProps) {
    super(props);
  }

  override render() {
    return (
      <div>
        <React.Suspense fallback={null}>
          <AsyncComponent />
        </React.Suspense>
      </div>
    );
  }
}

export default RouterProvider;
