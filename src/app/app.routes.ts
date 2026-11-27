import { Routes } from '@angular/router';
import { REMOTE_META, REMOTE_ROUTES } from './remote.routes';

// Mode standalone: route yang sama dengan yang dipakai shell, dengan prefix yang sama pula.
export const appRoutes: Routes = [
  { path: REMOTE_META.prefix, children: REMOTE_ROUTES },
  { path: '', pathMatch: 'full', redirectTo: REMOTE_META.prefix },
];
