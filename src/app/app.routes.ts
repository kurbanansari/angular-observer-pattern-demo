import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./features/notification/pages/dashboard/dashboard.component').then(
        (m) => m.DashboardComponent,
      ),
    title: 'Dashboard — Observer Pattern Demo',
  },
  {
    path: 'good-example',
    loadComponent: () =>
      import('./features/notification/pages/good-example/good-example.component').then(
        (m) => m.GoodExampleComponent,
      ),
    title: 'Good Example — Observer Pattern Demo',
  },
  {
    path: 'bad-example',
    loadComponent: () =>
      import('./features/notification/pages/bad-example/bad-example.component').then(
        (m) => m.BadExampleComponent,
      ),
    title: 'Bad Example — Observer Pattern Demo',
  },
  { path: '**', redirectTo: 'dashboard' },
];
