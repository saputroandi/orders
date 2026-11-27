import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { REMOTE_META, REMOTE_ROUTES } from './remote.routes';

// Hanya dipakai saat remote berjalan standalone (npm start); di dalam shell yang dimuat hanya ./Routes.
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="container py-3">
      <h5>{{ title }} (standalone)</h5>
      <nav class="nav mb-3">
        @for (item of items; track item.link) {
          <a class="nav-link" [routerLink]="item.link" routerLinkActive="fw-bold">{{ item.label }}</a>
        }
      </nav>
      <router-outlet />
    </div>
  `,
})
export class AppComponent {
  protected readonly title = REMOTE_META.title;
  protected readonly items = REMOTE_ROUTES.flatMap((r) => {
    const label = r.data?.['label'];
    return typeof label === 'string' ? [{ label, link: `/${REMOTE_META.prefix}/${r.path ?? ''}` }] : [];
  });
}
