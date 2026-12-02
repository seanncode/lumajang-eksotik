import { Component, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ThemeService } from '../../services/theme';

@Component({
  selector: 'app-tentang',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './tentang.html',
})
export class Tentang {
  theme = inject(ThemeService);
  private http = inject(HttpClient);

  feedbackName = signal<string>('');
  feedbackType = signal<string>('Feedback');
  feedbackMessage = signal<string>('');
  aboutFormNotice = signal<string>('');

  handleAboutFormSubmit(e: Event): void {
    e.preventDefault();
    const name = this.feedbackName().trim();
    const type = this.feedbackType();
    const message = this.feedbackMessage().trim();
    if (!name || !message) return;

    this.http.post('http://localhost:8080/api/publik/feedback', { name, type, message }).subscribe({
      next: () => {
        this.aboutFormNotice.set(
          this.theme.lang() === 'id'
            ? `Terima kasih, ${name}. ${type} Anda telah tersimpan di database.`
            : `Thank you, ${name}. Your ${type} has been saved to the database.`,
        );
        this.feedbackMessage.set('');
      },
      error: () => {
        this.aboutFormNotice.set(
          this.theme.lang() === 'id'
            ? 'Gagal mengirim pesan. Pastikan server backend berjalan.'
            : 'Failed to submit. Please ensure the backend server is running.',
        );
      },
    });
  }
}
