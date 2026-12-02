import { Component, OnInit, OnDestroy, inject, PLATFORM_ID, signal, effect } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ThemeService } from '../../services/theme';
import { WisataService } from '../../services/wisata';

@Component({
  selector: 'app-beranda',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './beranda.html',
})
export class Beranda implements OnInit, OnDestroy {
  theme = inject(ThemeService);
  wisata = inject(WisataService);
  private router = inject(Router);
  private isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private slideshowInterval?: ReturnType<typeof setInterval>;

  currentSlide = signal<number>(0);
  heroSearchInput = signal<string>('');

  constructor() {
    effect(() => {
      const auto = this.theme.autoSlideshow();
      if (auto) {
        this.startSlideshowTimer();
      } else if (this.slideshowInterval) {
        clearInterval(this.slideshowInterval);
        this.slideshowInterval = undefined;
      }
    });
  }

  ngOnInit(): void {
    this.startSlideshowTimer();
  }

  ngOnDestroy(): void {
    if (this.slideshowInterval) clearInterval(this.slideshowInterval);
  }

  goToSlide(index: number): void {
    const total = this.wisata.heroSlides.length;
    this.currentSlide.set((index + total) % total);
    if (this.theme.autoSlideshow()) {
      this.startSlideshowTimer();
    }
  }

  nextSlide(): void {
    this.goToSlide(this.currentSlide() + 1);
  }

  startSlideshowTimer(): void {
    if (this.slideshowInterval) {
      clearInterval(this.slideshowInterval);
      this.slideshowInterval = undefined;
    }
    if (!this.isBrowser) return;
    if (this.theme.autoSlideshow()) {
      this.slideshowInterval = setInterval(() => this.nextSlide(), 3000);
    }
  }

  handleHeroSearch(e: Event): void {
    e.preventDefault();
    const q = this.heroSearchInput().trim();
    this.router.navigate(['/jelajah'], { queryParams: q ? { q } : {} });
  }
}
