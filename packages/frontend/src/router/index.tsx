import { createHashRouter } from "../routerJs/ReactRouterDOM/index.tsx";
import React, { lazy } from "react";

const Home = lazy(() => import('../views/Home'));
const About = lazy(() => import('../views/About'));
const DontStarve = lazy(() => import('@/views/DontStarve'));
const router = createHashRouter([
  {
    path: '/',
    element: <Home />,
  },
  {
    path: '/about',
    element: <About />,
  },
  {
    path: '/dontStarve',
    element: <DontStarve />,
  }
])


export default router;
