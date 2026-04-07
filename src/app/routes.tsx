import { createBrowserRouter } from 'react-router';
import { Splash } from './components/Splash';
import { Authentication } from './components/Authentication';
import { Dashboard } from './components/Dashboard';
import { Diagnosis } from './components/Diagnosis';
import { RemoteControl } from './components/RemoteControl';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Splash,
  },
  {
    path: '/auth',
    Component: Authentication,
  },
  {
    path: '/dashboard',
    Component: Dashboard,
  },
  {
    path: '/diagnosis',
    Component: Diagnosis,
  },
  {
    path: '/remote',
    Component: RemoteControl,
  },
]);
