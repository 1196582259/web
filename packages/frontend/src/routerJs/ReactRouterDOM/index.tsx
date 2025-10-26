import React from 'react';
interface RouteObject {
  path: string;
  element: React.ReactNode;
  children?: RouteObject[];
}

interface RouterObject {
  routes: RouteObject[];
}

interface RouterProviderProps {
  router: RouterObject;
}

export const createBrowserRouter = (routes: RouteObject[]) => {
  return {
    routes
  } as RouterObject;
};

export const createHashRouter = (routes: RouteObject[]) => {
  return {
    routes
  } as RouterObject;
};

interface RouterProviderState {
  currentRoute: RouteObject | undefined;
  url: string;
}

export class RouterProvider extends React.Component<RouterProviderProps, RouterProviderState> {
  constructor(props: RouterProviderProps) {
    super(props);
    const { router } = this.props;
    const { routes } = router;
    this.state = {
      currentRoute: routes.find((route) => route.path === window.location.hash.slice(1)),
      url: window.location.hash.slice(1)
    };
  }

  override componentDidMount(): void {
    window.addEventListener('hashchange', this.handleHashChange);
  }
  override componentWillUnmount(): void {
    window.removeEventListener('hashchange', this.handleHashChange);
  }
  handleHashChange = () => {
    debugger;
    const { router } = this.props;
    const { routes } = router;
    this.setState({
      currentRoute: routes.find((route) => route.path === window.location.hash.slice(1)),
      url: window.location.hash.slice(1)
    });
  };

  override render() {
    const { router } = this.props;
    const { currentRoute } = this.state;
    return <>{currentRoute?.element}</>;
  }
}

export class Router {
  static _Router: Router | null = null;
  constructor() {
    if (Router._Router) {
      return Router._Router;
    }
    Router._Router = this;
  }

  push(url: string) {
    window.location.hash = url;
  }
}
