import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { DestinationItem } from '../../models/wisata';
import { ThemeService } from '../../services/theme';
import { WisataService } from '../../services/wisata';

@Component({
  selector: 'app-jelajah',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './jelajah.html',
})
export class Jelajah implements OnInit {
  theme = inject(ThemeService);
  wisata = inject(WisataService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  searchQuery = signal<string>('');
  selectedCategory = signal<string>('all');
  selectedKecamatan = signal<string>('all');
  selectedDifficulty = signal<string>('all');

  filteredDestinations = computed(() => {
    const q = this.searchQuery().toLowerCase().trim();
    const cat = this.selectedCategory();
    const kec = this.selectedKecamatan();
    const diff = this.selectedDifficulty();

    return this.wisata.destinationsData().filter((item) => {
      const matchCat = cat === 'all' || item.category === cat;
      const matchKec = kec === 'all' || item.kecamatan === kec;
      const matchDiff = diff === 'all' || item.difficulty === diff;
      const matchSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.kecamatan.toLowerCase().includes(q);
      return matchCat && matchKec && matchDiff && matchSearch;
    });
  });

  ngOnInit(): void {
    this.route.queryParams.subscribe((params) => {
      if (params['q']) {
        this.searchQuery.set(params['q']);
      }
    });
  }

  getDifficultyLabel(diff: DestinationItem['difficulty']): string {
    if (this.theme.lang() === 'en') {
      if (diff === 'Mudah') return 'Easy';
      if (diff === 'Menengah') return 'Medium';
      if (diff === 'Sulit') return 'Hard';
    }
    return diff;
  }

  resetFilters(): void {
    this.selectedCategory.set('all');
    this.selectedKecamatan.set('all');
    this.selectedDifficulty.set('all');
    this.searchQuery.set('');
  }

  focusDestinationOnMap(id: number): void {
    this.router.navigate(['/peta'], { queryParams: { id } });
  }
}
