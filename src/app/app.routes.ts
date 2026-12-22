import { Routes } from '@angular/router';
import { MainLayoutComponent } from './core/layout/main-layout/main-layout.component';
import { DashboardComponent } from './features/dashboard/dashboard.component';

export const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,

    children: [
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full',
      },

      {
        path: 'dashboard',
        component: DashboardComponent,
      },

      // Temporary routes for navigation.
      // We will replace these with actual features.

      {
        path: 'projects',
        component: DashboardComponent,
      },

      {
        path: 'tasks',
        component: DashboardComponent,
      },

      {
        path: 'kanban',
        component: DashboardComponent,
      },

      {
        path: 'team',
        component: DashboardComponent,
      },

      {
        path: 'calendar',
        component: DashboardComponent,
      },

      {
        path: 'reports',
        component: DashboardComponent,
      },
    ],
  },

  {
    path: '**',
    redirectTo: 'dashboard',
  },
];
