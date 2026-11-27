import { Routes } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { mockApiInterceptor } from './mock-api.interceptor';

/** Prefix URL remote ini: shell dan mode standalone sama-sama memakai /order/... */
export const REMOTE_META = { prefix: 'order', title: 'Orders' };

// providers dipasang langsung di route yang berlabel agar shell bisa membaca `data.label`,
// dan interceptor mock hanya berlaku di subtree route ini (tidak bocor ke shell).
// Nama export harus sama dengan yang dibaca shell (REMOTE_ROUTES, REMOTE_META).
export const REMOTE_ROUTES: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'list' },
  {
    path: 'list',
    data: { label: 'Order List', icon: 'bi-list' },
    providers: [provideHttpClient(withInterceptors([mockApiInterceptor]))],
    loadComponent: () => import('./orders/orders.component').then((m) => m.OrdersComponent),
  },
  {
    path: 'downloads',
    data: { label: 'Downloads', icon: 'bi-download' },
    loadComponent: () =>
      import('./downloads/downloads.component').then((m) => m.DownloadsComponent),
  },
];
