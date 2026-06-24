import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'form3',
    loadComponent: () =>
      import('./forms/form3-international/form3.component').then(m => m.Form3Component)
  },
  // Add future forms here:
  // { path: 'form1', loadComponent: () => import('./forms/form1-domestic/form1.component').then(m => m.Form1Component) },
  // { path: 'form2', loadComponent: () => import('./forms/form2-freelance/form2.component').then(m => m.Form2Component) },
  { path: '', redirectTo: 'form3', pathMatch: 'full' }
];
