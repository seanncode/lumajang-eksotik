import { Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { ThemeService } from '../../services/theme';
import { WisataService } from '../../services/wisata';

@Component({
  selector: 'app-panduan',
  standalone: true,
  templateUrl: './panduan.html',
})
export class Panduan {
  theme = inject(ThemeService);
  wisata = inject(WisataService);
  private router = inject(Router);

  activeArticleId = signal<number | null>(null);

  activeArticle = computed(() => {
    const id = this.activeArticleId();
    if (id === null) return null;
    return this.wisata.articlesData.find((a) => a.id === id) ?? null;
  });

  openArticleModal(articleId: number): void {
    this.activeArticleId.set(articleId);
  }

  closeArticleModal(): void {
    this.activeArticleId.set(null);
  }

  focusLodgingOnMap(stayId: number): void {
    this.router.navigate(['/peta'], { queryParams: { lodgingId: stayId } });
  }
}
