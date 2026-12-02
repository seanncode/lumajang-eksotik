import { Component, inject } from '@angular/core';
import { ToastService } from './toast';

@Component({
  selector: 'app-toast',
  template: `
    <div class="fixed top-4 right-4 z-[9999] flex flex-col gap-2">
      @for (t of toast.daftar(); track t.id) {
        <div
          class="px-4 py-3 rounded-lg shadow-lg text-white text-sm font-medium"
          [class.bg-hijau]="t.jenis === 'sukses'"
          [class.bg-red-600]="t.jenis === 'error'"
        >
          {{ t.teks }}
        </div>
      }
    </div>
  `,
})
export class ToastContainer {
  toast = inject(ToastService);
}
