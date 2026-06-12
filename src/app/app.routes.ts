import { Routes } from '@angular/router';

import { ProfilePage } from './features/profile/profile-page';
import { HomePage } from './features/home/page/home-page';

export const routes: Routes = [
  {
    path: '',
    component: HomePage,
  },

  {
    path: 'profile',
    component: ProfilePage,
  },

  {
    path: '**',
    redirectTo: '',
  },
];
