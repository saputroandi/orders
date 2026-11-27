import { Component, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { Order } from '../mock-api.interceptor';

@Component({
  selector: 'orders-list',
  standalone: true,
  imports: [FormsModule],
  template: `
    <h4>Orders (remote)</h4>

    @if (loading()) {
      <div class="spinner-border" role="status"></div>
    }
    @if (error()) {
      <div class="alert alert-danger">
        Gagal memuat. <button class="btn btn-sm btn-light" (click)="load()">Retry</button>
      </div>
    }

    <table class="table">
      <thead>
        <tr><th>ID</th><th>Item</th><th>Qty</th></tr>
      </thead>
      <tbody>
        @for (o of orders(); track o.id) {
          <tr><td>{{ o.id }}</td><td>{{ o.item }}</td><td>{{ o.qty }}</td></tr>
        }
      </tbody>
    </table>

    <form class="d-flex gap-2" (ngSubmit)="add()">
      <input class="form-control" name="item" [(ngModel)]="item" placeholder="Item" required />
      <input class="form-control" name="qty" type="number" min="1" [(ngModel)]="qty" required />
      <button class="btn btn-success">Add</button>
    </form>
  `,
})
export class OrdersComponent {
  private readonly http = inject(HttpClient);

  protected readonly orders = signal<Order[]>([]);
  protected readonly loading = signal(false);
  protected readonly error = signal(false);
  protected item = '';
  protected qty = 1;

  constructor() {
    this.load();
  }

  load(): void {
    this.loading.set(true);
    this.error.set(false);
    this.http.get<Order[]>('/api/orders').subscribe({
      next: (d) => {
        this.orders.set(d);
        this.loading.set(false);
      },
      error: () => {
        this.error.set(true);
        this.loading.set(false);
      },
    });
  }

  add(): void {
    this.http.post<Order>('/api/orders', { item: this.item, qty: this.qty }).subscribe({
      next: (o) => {
        this.orders.update((l) => [...l, o]);
        this.item = '';
        this.qty = 1;
      },
      error: () => this.error.set(true),
    });
  }
}
