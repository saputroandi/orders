import { Component, input, output } from '@angular/core';

@Component({
  selector: 'orders-widget',
  standalone: true,
  template: `
    <div class="card p-2 d-flex flex-row align-items-center gap-2">
      <b>{{ title() }}</b> — counter dari shell: {{ counter() }}
      <button class="btn btn-sm btn-outline-primary ms-auto" (click)="bump.emit()">
        +1 (output ke parent)
      </button>
    </div>
  `,
})
export class OrdersWidgetComponent {
  // Parent -> child
  title = input<string>('');
  counter = input(0);
  // Child -> parent
  bump = output<void>();
}
