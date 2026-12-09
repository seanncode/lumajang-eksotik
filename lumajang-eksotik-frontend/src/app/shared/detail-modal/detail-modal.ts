import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ThemeService } from '../../services/theme';
import { WisataService } from '../../services/wisata';

@Component({
  selector: 'app-detail-modal',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './detail-modal.html',
})
export class DetailModal {
  theme = inject(ThemeService);
  wisata = inject(WisataService);
  private router = inject(Router);

  destReviewAuthor = signal<string>('');
  destReviewComment = signal<string>('');

  // handleDestinationReviewSubmit(e: Event, destId: number): void {
  //   e.preventDefault();
  //   const author = this.destReviewAuthor().trim();
  //   const comment = this.destReviewComment().trim();
  //   if (!author || !comment) return;

  //   this.wisata.addDestinationReview(destId, author, comment);
  //   this.destReviewComment.set('');
  // }

  goToMap(destId: number): void {
    this.wisata.closeDetailModal();
    this.router.navigate(['/peta'], { queryParams: { id: destId } });
  }
}
