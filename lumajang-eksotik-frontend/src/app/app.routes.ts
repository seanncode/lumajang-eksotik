import { inject } from '@angular/core';
import { Routes, Router } from '@angular/router';

import { authGuard } from './guards/auth.guard';
import { AuthService } from './services/auth.service';
import { AdminLayout } from './features/admin/admin-layout/admin-layout';

export const routes: Routes = [
  { path: '', redirectTo: 'beranda', pathMatch: 'full' },
  {
    path: 'beranda',
    loadComponent: () => import('./features/beranda/beranda').then((m) => m.Beranda),
  },
  {
    path: 'jelajah',
    loadComponent: () => import('./features/jelajah/jelajah').then((m) => m.Jelajah),
  },
  {
    path: 'peta',
    loadComponent: () => import('./features/peta/peta').then((m) => m.Peta),
  },
  {
    path: 'panduan',
    loadComponent: () => import('./features/panduan/panduan').then((m) => m.Panduan),
  },
  {
    path: 'tentang',
    loadComponent: () => import('./features/tentang/tentang').then((m) => m.Tentang),
  },

  // Halaman login: jika status isLoggedIn() true, langsung arahkan ke /admin
  {
    path: 'login',
    canActivate: [
      () => {
        const auth = inject(AuthService);
        const router = inject(Router);
        return auth.isLoggedIn() ? router.createUrlTree(['/admin']) : true;
      },
    ],
    loadComponent: () => import('./features/login/login').then((m) => m.Login),
  },

  // Area Admin (wajib melewati authGuard)
  {
    path: 'admin',
    canActivate: [authGuard],
    canActivateChild: [authGuard],
    component: AdminLayout,
    children: [
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full',
      },
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./features/admin/admin-dashboard/admin-dashboard').then(
            (m) => m.AdminDashboardComponent,
          ),
      },
      {
        path: 'destinasi',
        loadComponent: () =>
          import('./features/admin/admin-destinasi/admin-destinasi').then((m) => m.AdminDestinasi),
      },
      {
        path: 'panduan',
        loadComponent: () =>
          import('./features/admin/admin-panduan/admin-panduan').then((m) => m.AdminPanduan),
      },
      {
        path: 'artikel',
        loadComponent: () =>
          import('./features/admin/admin-artikel/admin-artikel').then((m) => m.AdminArtikel),
      },
      // {
      //   path: 'pengguna',
      //   loadComponent: () =>
      //     import('./features/admin/admin-pengguna/admin-pengguna').then((m) => m.AdminPengguna),
      // },
      // {
      //   path: 'peta',
      //   loadComponent: () =>
      //     import('./features/admin/admin-peta/admin-peta').then((m) => m.AdminPetaComponent),
      // },
    ],
  },

  // Rute wildcard untuk URL tidak dikenal
  { path: '**', redirectTo: 'beranda' },
];
