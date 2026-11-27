import { Component } from '@angular/core';

@Component({
  selector: 'orders-downloads',
  standalone: true,
  template: `
    <h4>Downloads</h4>
    <button class="btn btn-primary me-2" (click)="downloadStatic('sample-report.csv')">
      Download static CSV
    </button>
    <button class="btn btn-primary me-2" (click)="downloadStatic('sample-guide.pdf')">
      Download static PDF
    </button>
    <button class="btn btn-outline-primary" (click)="downloadGenerated()">
      Download generated CSV
    </button>
  `,
})
export class DownloadsComponent {
  // import.meta.url = URL chunk milik REMOTE (bukan origin shell),
  // jadi file static di public/files/ remote ter-resolve ke domain remote.
  private readonly base = new URL('./files/', import.meta.url).href;

  async downloadStatic(name: string): Promise<void> {
    // fetch -> blob, karena atribut `download` diabaikan untuk URL cross-origin.
    const res = await fetch(this.base + name);
    if (!res.ok) throw new Error(`Download gagal: ${res.status}`);
    this.save(await res.blob(), name);
  }

  downloadGenerated(): void {
    const rows: (string | number)[][] = [
      ['id', 'item', 'qty'],
      [1, 'Keyboard', 2],
      [2, 'Mouse', 5],
    ];
    const csv = rows.map((r) => r.join(',')).join('\n');
    this.save(new Blob([csv], { type: 'text/csv' }), 'orders.csv');
  }

  private save(blob: Blob, filename: string): void {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }
}
