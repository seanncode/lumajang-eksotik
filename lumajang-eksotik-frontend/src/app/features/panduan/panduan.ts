import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs';
import { ThemeService } from '../../services/theme';
import {
  WisataService,
  ArtikelPublikItem,
  isDraftArtikel,
} from '../../services/wisata';

@Component({
  selector: 'app-panduan',
  standalone: true,
  templateUrl: './panduan.html',
})
export class Panduan implements OnInit {
  theme = inject(ThemeService);
  wisata = inject(WisataService);
  private router = inject(Router);

  artikelTerpilih = signal<ArtikelPublikItem | null>(null);

  /** Hanya artikel berstatus Publik yang muncul di halaman Panduan */
  daftarArtikelPublik = computed<ArtikelPublikItem[]>(() =>
    this.wisata.articlesPublik().filter((item) => !isDraftArtikel(item)),
  );

  constructor() {
    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe(() => {
        this.wisata.loadAllPublicData();
      });
  }

  ngOnInit(): void {
    this.wisata.loadAllPublicData();
  }

  isDraft(item: Partial<ArtikelPublikItem> | null | undefined): boolean {
    return isDraftArtikel(item);
  }

  bukaArtikel(item: ArtikelPublikItem): void {
    if (isDraftArtikel(item)) return;
    this.artikelTerpilih.set(item);
  }

  tutupArtikel(): void {
    this.artikelTerpilih.set(null);
  }
}