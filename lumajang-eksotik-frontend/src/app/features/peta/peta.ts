import {
  Component,
  AfterViewInit,
  OnDestroy,
  ElementRef,
  ViewChild,
  computed,
  inject,
  PLATFORM_ID,
  signal,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import type * as L from 'leaflet';
import { ThemeService } from '../../services/theme';
import { WisataService } from '../../services/wisata';

@Component({
  selector: 'app-peta',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './peta.html',
})
export class Peta implements AfterViewInit, OnDestroy {
  @ViewChild('lumajangMapEl') lumajangMapEl?: ElementRef<HTMLDivElement>;

  theme = inject(ThemeService);
  wisata = inject(WisataService);
  private route = inject(ActivatedRoute);
  private isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  private L?: typeof import('leaflet');
  private leafletMap?: L.Map;
  private leafletMarkersLayer?: L.LayerGroup;

  mapCategory = signal<string>('all');
  mapSearchQuery = signal<string>('');
  selectedMapId = signal<number>(1);
  mapStatusCaption = signal<string>('Menampilkan titik wisata Kabupaten Lumajang');

  filteredMapDestinations = computed(() => {
    const q = this.mapSearchQuery().toLowerCase().trim();
    const cat = this.mapCategory();
    return this.wisata.destinationsData().filter((d) => {
      const matchCat = cat === 'all' || d.category === cat;
      const matchSearch =
        !q ||
        d.name.toLowerCase().includes(q) ||
        d.location.toLowerCase().includes(q) ||
        d.kecamatan.toLowerCase().includes(q) ||
        d.category.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  });

  selectedMapDestination = computed(() => {
    const visible = this.filteredMapDestinations();
    if (visible.length === 0) return null;
    return visible.find((d) => d.id === this.selectedMapId()) ?? visible[0];
  });

  ngAfterViewInit(): void {
    if (!this.isBrowser) return;

    this.route.queryParams.subscribe(async (params) => {
      if (params['id']) {
        this.selectedMapId.set(Number(params['id']));
        this.mapCategory.set('all');
        this.mapSearchQuery.set('');
      }

      await this.initOrRefreshMap();

      if (params['lodgingId']) {
        const stayId = Number(params['lodgingId']);
        await this.focusLodgingPopup(stayId);
      }
    });
  }

  ngOnDestroy(): void {
    if (this.leafletMap) {
      this.leafletMap.remove();
    }
  }

  private async ensureLeaflet(): Promise<typeof import('leaflet') | undefined> {
    if (!this.isBrowser) return undefined;
    if (!this.L) {
      const mod = await import('leaflet');
      this.L = (mod.default ?? mod) as typeof import('leaflet');
    }
    return this.L;
  }

  async initOrRefreshMap(): Promise<void> {
    if (!this.isBrowser || !this.lumajangMapEl?.nativeElement) return;
    const L = await this.ensureLeaflet();
    if (!L) return;

    const visibleItems = this.filteredMapDestinations();
    const selected = this.selectedMapDestination();

    if (selected) {
      this.selectedMapId.set(selected.id);
      this.mapStatusCaption.set(
        this.theme.lang() === 'id'
          ? `Fokus lokasi: ${selected.name} (${selected.coords[0]}, ${selected.coords[1]})`
          : `Focused spot: ${selected.name} (${selected.coords[0]}, ${selected.coords[1]})`,
      );
    } else {
      this.mapStatusCaption.set(
        this.theme.lang() === 'id'
          ? 'Tidak ada titik wisata yang sesuai dengan pencarian'
          : 'No matching tourism points found',
      );
    }

    if (!this.leafletMap) {
      this.leafletMap = L.map(this.lumajangMapEl.nativeElement, {
        center: [-8.135, 113.02],
        zoom: 10,
        scrollWheelZoom: true,
      });

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 18,
      }).addTo(this.leafletMap);

      this.leafletMarkersLayer = L.layerGroup().addTo(this.leafletMap);
    }

    this.leafletMap.invalidateSize();
    this.leafletMarkersLayer?.clearLayers();

    visibleItems.forEach((item) => {
      const isSelected = item.id === this.selectedMapId();
      const marker = L.circleMarker(item.coords, {
        radius: isSelected ? 11 : 8,
        fillColor: isSelected ? '#0284c7' : '#06b6d4',
        color: '#ffffff',
        weight: 2.5,
        opacity: 1,
        fillOpacity: 0.92,
      });

      marker.bindPopup(`
        <div style="min-width:175px;">
          <div style="font-size:11px;font-weight:600;color:#0284c7;margin-bottom:2px;">${item.category}</div>
          <div style="font-weight:700;font-size:14px;color:#0f172a;margin-bottom:4px;">${item.name}</div>
          <div style="font-size:12px;color:#475569;margin-bottom:8px;">${item.location}</div>
          <a href="${item.mapsUrl}" target="_blank" rel="noopener noreferrer"
             style="font-size:12px;font-weight:600;color:#0369a1;text-decoration:underline;">
            Navigasi Rute
          </a>
        </div>
      `);

      marker.on('click', () => {
        this.selectMapLocation(item.id);
      });

      if (this.leafletMarkersLayer) {
        marker.addTo(this.leafletMarkersLayer);
      }
    });

    if (selected) {
      this.leafletMap.setView(selected.coords, 11, { animate: !this.theme.reduceMotion() });
    }
  }

  private async focusLodgingPopup(stayId: number): Promise<void> {
    const stay = this.wisata.lodgingData.find((s) => s.id === stayId);
    const L = await this.ensureLeaflet();
    if (!stay || !this.leafletMap || !L) return;

    this.mapStatusCaption.set(
      this.theme.lang() === 'id'
        ? `Lokasi penginapan: ${stay.name} (${stay.area})`
        : `Lodging spot: ${stay.name} (${stay.area})`,
    );
    this.leafletMap.setView(stay.coords, 13, { animate: !this.theme.reduceMotion() });
    L.popup()
      .setLatLng(stay.coords)
      .setContent(
        `
        <div style="min-width:175px;">
          <div style="font-size:11px;font-weight:600;color:#0284c7;margin-bottom:2px;">${stay.area}</div>
          <div style="font-weight:700;font-size:14px;color:#0f172a;margin-bottom:4px;">${stay.name}</div>
          <div style="font-size:12px;color:#475569;margin-bottom:8px;">${stay.near}</div>
          <a href="${stay.mapsUrl}" target="_blank" rel="noopener noreferrer"
             style="font-size:12px;font-weight:600;color:#0369a1;text-decoration:underline;">
            Buka di Google Maps
          </a>
        </div>
      `,
      )
      .openOn(this.leafletMap);
  }

  handleMapSearch(query: string): void {
    this.mapSearchQuery.set(query || '');
    const visible = this.filteredMapDestinations();
    if (visible.length > 0 && !visible.some((d) => d.id === this.selectedMapId())) {
      this.selectedMapId.set(visible[0].id);
    }
    this.initOrRefreshMap();
  }

  setMapCategory(cat: string): void {
    this.mapCategory.set(cat);
    const visible = this.filteredMapDestinations();
    if (visible.length > 0 && !visible.some((d) => d.id === this.selectedMapId())) {
      this.selectedMapId.set(visible[0].id);
    }
    this.initOrRefreshMap();
  }

  selectMapLocation(id: number): void {
    this.selectedMapId.set(id);
    this.initOrRefreshMap();
  }

  resetMapView(): void {
    this.mapCategory.set('all');
    this.mapSearchQuery.set('');
    this.selectedMapId.set(1);
    this.initOrRefreshMap();
  }
}
