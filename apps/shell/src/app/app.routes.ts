import { NxWelcome } from './nx-welcome';
import { Route } from '@angular/router';

export const appRoutes: Route[] = [
  {
    path: 'statement',
    loadChildren: () => import('statement/Routes').then((m) => m!.remoteRoutes),
  },
  {
    path: 'bcrb',
    loadChildren: () => import('bcrb/Routes').then((m) => m!.remoteRoutes),
  },
  {
    path: 'online-account',
    loadChildren: () =>
      import('online-account/Routes').then((m) => m!.remoteRoutes),
  },
  {
    path: '',
    component: NxWelcome,
  },
];
