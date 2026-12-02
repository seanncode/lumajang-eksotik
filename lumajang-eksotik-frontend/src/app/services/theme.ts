import { Injectable, inject, PLATFORM_ID, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { ColorTheme } from '../models/wisata';

const I18N_DICT: Record<'id' | 'en', Record<string, string>> = {
  id: {
    tagline: 'Pesona Alam & Wisata',
    nav_home: 'Beranda',
    nav_destinations: 'Destinasi',
    nav_map: 'Peta',
    nav_guide: 'Panduan',
    nav_about: 'Tentang Kami',
    nav_settings: 'Pengaturan',
    hero_title_1: 'Jelajah',
    hero_subtitle:
      'Temukan pesona air terjun megah, danau pegunungan yang jernih, pantai selatan yang tenang, dan hutan asri di Kabupaten Lumajang.',
    search_placeholder: 'Cari destinasi wisata di Lumajang...',
    btn_search: 'Cari',
    cta_explore: 'Jelajahi Destinasi',
    cta_map: 'Buka Peta Wisata',
    featured_badge: 'Sorotan Alam Lumajang',
    featured_title: 'Destinasi Populer Pilihan',
    view_all_dest: 'Lihat Semua Destinasi',
    dest_badge: 'Eksplorasi Wisata',
    dest_title: 'Destinasi Wisata Lumajang',
    dest_desc:
      'Pilih kategori wisata, cari lokasi favorit, lalu buka detail destinasi untuk melihat galeri foto dan navigasi rute.',
    kec_all: 'Semua Kecamatan',
    diff_all: 'Semua Tingkat',
    diff_easy: 'Mudah',
    diff_medium: 'Menengah',
    diff_hard: 'Sulit',
    cat_all: 'Semua Wisata',
    cat_waterfall: 'Air Terjun',
    cat_mountain: 'Gunung & Ranu',
    cat_beach: 'Pantai',
    cat_nature: 'Edukasi & Alam',
    empty_title: 'Destinasi Tidak Ditemukan',
    empty_desc: 'Coba gunakan kata kunci lain atau pilih kategori wisata yang berbeda.',
    btn_reset: 'Tampilkan Semua Wisata',
    map_badge: 'Peta Sebaran Interaktif',
    map_title: 'Peta Wisata Interaktif Lumajang',
    map_desc:
      'Klik marker pada peta atau pilih lokasi di bawah untuk memfokuskan peta, melihat galeri singkat, dan membuka navigasi rute.',
    reset_map: 'Reset Tampilan Peta',
    guide_badge: 'Panduan & Artikel Wisata',
    guide_title: 'Panduan Perjalanan & Artikel Lumajang',
    guide_desc:
      'Informasi praktis persiapan wisata alam, waktu kunjungan terbaik, serta artikel perjalanan di Kabupaten Lumajang.',
    tip1_title: 'Waktu Terbaik Berkunjung',
    tip1_desc:
      'Pagi hari memberikan cahaya terbaik di air terjun dan danau, sementara musim kemarau ideal untuk lanskap pegunungan dan pesisir.',
    tip2_title: 'Perlengkapan Wajib',
    tip2_desc:
      'Gunakan alas kaki anti-selip untuk jalur air terjun, jaket hangat untuk dataran tinggi, serta pelindung tahan air untuk ponsel dan kamera.',
    tip3_title: 'Etika & Keselamatan Alam',
    tip3_desc:
      'Patuhi batas aman di sekitar tebing dan aliran air, bawa kembali sampah pribadi, dan gunakan pemandu lokal saat menyusuri jalur menantang.',
    article_heading: 'Artikel Wisata',
    lodging_badge: 'Akomodasi Sekitar Wisata',
    lodging_heading: 'Rekomendasi Penginapan',
    about_badge: 'Tentang Jelajah Lumajang',
    about_title: 'Menghadirkan Pesona Alam Lumajang dalam Satu Portal',
    about_desc:
      'Jelajah Lumajang dirancang sebagai portal informasi wisata yang bersih, responsif, dan mudah digunakan untuk membantu wisatawan mengenal ragam destinasi alam di Kabupaten Lumajang—mulai dari air terjun, danau pegunungan, kawasan konservasi alam, hingga pesisir selatan.',
    stat_dest: 'Destinasi Alam',
    stat_cat: 'Kategori Utama',
    stat_slide: 'Interval Slideshow',
    stat_lang: 'Dukungan Bahasa',
    form_badge: 'Masukan Pengunjung',
    form_title: 'Kirim Feedback, Ulasan, atau Laporan Bug',
    form_desc:
      'Bagikan pengalaman Anda menggunakan website, beri ulasan, atau laporkan kendala teknis yang ditemukan.',
    form_name_label: 'Nama',
    form_name_placeholder: 'Masukkan nama Anda',
    form_type_label: 'Jenis Kiriman',
    type_feedback: 'Feedback',
    type_review: 'Ulasan',
    type_bug: 'Laporan Bug',
    form_msg_label: 'Pesan / Detail',
    form_msg_placeholder: 'Tuliskan feedback, ulasan, atau detail bug beserta halaman/fiturnya...',
    form_submit: 'Kirim',
    footer_info_title: 'Informasi Website',
    footer_info_desc:
      'Jelajah Lumajang adalah portal informasi pariwisata alam Kabupaten Lumajang yang menyajikan daftar destinasi, peta lokasi interaktif, panduan perjalanan, dan rekomendasi penginapan.',
    footer_adv_title: 'Keunggulan',
    footer_adv_1:
      'Pencarian dan filter destinasi cepat berdasarkan kategori, kecamatan, dan tingkat jalur.',
    footer_adv_2:
      'Peta interaktif dan akses navigasi rute langsung ke lokasi wisata maupun penginapan.',
    footer_adv_3: 'Mendukung dua bahasa (ID/EN), tema warna lembut, serta mode terang dan gelap.',
    footer_contact_title: 'Kontak',
    footer_copy: 'Portal Informasi Pariwisata Alam Kabupaten Lumajang',
    settings_title: 'Pengaturan Tampilan',
    set_lang: 'Bahasa / Language',
    set_mode: 'Mode Pencahayaan',
    mode_light: 'Mode Terang',
    mode_dark: 'Mode Gelap',
    set_color_theme: 'Pilihan Warna Tema Soft',
    theme_air: 'Air Jernih (Soft Blue Clean)',
    theme_air_desc: 'Biru air lembut yang bersih & menyegarkan',
    theme_laut: 'Laut Selatan',
    theme_laut_desc: 'Biru samudera malam yang menenangkan',
    dark_only_tag: 'Khusus Mode Gelap',
    theme_bumi: 'Bumi Mahameru',
    theme_bumi_desc: 'Hijau alam lembut khas dedaunan pegunungan',
    set_more: 'Pengaturan Lainnya',
    opt_slideshow: 'Slideshow Otomatis (3 Detik)',
    opt_slideshow_desc: 'Ganti latar alam Lumajang otomatis di Beranda',
    opt_font: 'Ukuran Teks Lebih Besar',
    opt_font_desc: 'Tingkatkan keterbacaan teks antarmuka',
    opt_motion: 'Hapus Animasi',
    opt_motion_desc: 'Hapus transisi & efek animasi antarmuka',
    btn_done: 'Selesai',
  },
  en: {
    tagline: 'Nature & Tourism',
    nav_home: 'Home',
    nav_destinations: 'Destinations',
    nav_map: 'Map',
    nav_guide: 'Guide',
    nav_about: 'About Us',
    nav_settings: 'Settings',
    hero_title_1: 'Explore',
    hero_subtitle:
      'Discover majestic waterfalls, serene highland lakes, peaceful southern beaches, and lush green forests across Lumajang Regency.',
    search_placeholder: 'Search tourism destinations in Lumajang...',
    btn_search: 'Search',
    cta_explore: 'Explore Destinations',
    cta_map: 'Open Tourism Map',
    featured_badge: 'Lumajang Nature Highlights',
    featured_title: 'Featured Destinations',
    view_all_dest: 'View All Destinations',
    dest_badge: 'Tourism Exploration',
    dest_title: 'Lumajang Destinations',
    dest_desc:
      'Filter by category, search favorite spots, and open destination details for photo galleries and route navigation.',
    kec_all: 'All Districts',
    diff_all: 'All Levels',
    diff_easy: 'Easy',
    diff_medium: 'Medium',
    diff_hard: 'Hard',
    cat_all: 'All Destinations',
    cat_waterfall: 'Waterfalls',
    cat_mountain: 'Mountains & Lakes',
    cat_beach: 'Beaches',
    cat_nature: 'Nature & Edu',
    empty_title: 'No Destinations Found',
    empty_desc: 'Try another keyword or choose a different tourism category.',
    btn_reset: 'Show All Destinations',
    map_badge: 'Interactive Location Map',
    map_title: 'Lumajang Interactive Tourism Map',
    map_desc:
      'Click map markers or pick a location below to focus the map, preview gallery photos, and start navigation.',
    reset_map: 'Reset Map View',
    guide_badge: 'Travel Guide & Articles',
    guide_title: 'Lumajang Travel Guide & Articles',
    guide_desc:
      'Practical tips for nature trips, best visiting hours, and travel stories across Lumajang Regency.',
    tip1_title: 'Best Time to Visit',
    tip1_desc:
      'Morning hours offer crisp light around waterfalls and lakes, while dry days are ideal for mountain and coastal views.',
    tip2_title: 'Essential Gear',
    tip2_desc:
      'Wear non-slip footwear near waterfalls, pack a warm layer for highlands, and bring waterproof protection for devices.',
    tip3_title: 'Nature Etiquette & Safety',
    tip3_desc:
      'Stay within safe boundaries near cliffs and currents, pack out all waste, and hire local guides on challenging trails.',
    article_heading: 'Travel Articles',
    lodging_badge: 'Nearby Accommodation',
    lodging_heading: 'Recommended Lodging',
    about_badge: 'About Jelajah Lumajang',
    about_title: "Bringing Lumajang's Nature Together in One Portal",
    about_desc:
      'Jelajah Lumajang is designed as a clean, responsive tourism portal helping visitors explore natural attractions across Lumajang Regency—from waterfalls and highland lakes to conservation forests and southern beaches.',
    stat_dest: 'Nature Spots',
    stat_cat: 'Main Categories',
    stat_slide: 'Slide Interval',
    stat_lang: 'Languages',
    form_badge: 'Visitor Input',
    form_title: 'Send Feedback, Review, or Bug Report',
    form_desc:
      'Share your experience using the website, leave a review, or report any technical issues you found.',
    form_name_label: 'Name',
    form_name_placeholder: 'Enter your name',
    form_type_label: 'Submission Type',
    type_feedback: 'Feedback',
    type_review: 'Review',
    type_bug: 'Bug Report',
    form_msg_label: 'Message / Details',
    form_msg_placeholder:
      'Write your feedback, review, or bug details along with the page or feature...',
    form_submit: 'Submit',
    footer_info_title: 'Website Information',
    footer_info_desc:
      'Jelajah Lumajang is a nature tourism information portal for Lumajang Regency providing destinations, interactive maps, travel guides, and lodging recommendations.',
    footer_adv_title: 'Highlights',
    footer_adv_1:
      'Fast destination search and filtering by category, district, and trail difficulty.',
    footer_adv_2: 'Interactive map and direct route navigation to attractions and nearby stays.',
    footer_adv_3: 'Supports two languages (ID/EN), soft color themes, and light or dark mode.',
    footer_contact_title: 'Contact',
    footer_copy: 'Lumajang Regency Nature Tourism Information Portal',
    settings_title: 'Display Settings',
    set_lang: 'Bahasa / Language',
    set_mode: 'Lighting Mode',
    mode_light: 'Light Mode',
    mode_dark: 'Dark Mode',
    set_color_theme: 'Soft Theme Color Options',
    theme_air: 'Air Jernih (Soft Blue Clean)',
    theme_air_desc: 'Fresh, clean soft water blue palette',
    theme_laut: 'Laut Selatan',
    theme_laut_desc: 'Calming deep southern ocean tones',
    dark_only_tag: 'Dark Mode Exclusive',
    theme_bumi: 'Bumi Mahameru',
    theme_bumi_desc: 'Soft natural leaf-green mountain tones',
    set_more: 'More Settings',
    opt_slideshow: 'Auto Slideshow (3 Seconds)',
    opt_slideshow_desc: 'Automatically cycle Lumajang nature backgrounds on Home',
    opt_font: 'Larger Text Size',
    opt_font_desc: 'Increase interface text readability',
    opt_motion: 'Remove Animations',
    opt_motion_desc: 'Remove interface transitions & animation effects',
    btn_done: 'Done',
  },
};

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  lang = signal<'id' | 'en'>('id');
  isDark = signal<boolean>(false);
  colorTheme = signal<ColorTheme>('air');
  autoSlideshow = signal<boolean>(true);
  largeFont = signal<boolean>(false);
  reduceMotion = signal<boolean>(false);
  settingsOpen = signal<boolean>(false);

  constructor() {
    this.syncDocumentThemeAttributes();
  }

  t(key: string): string {
    const dict = I18N_DICT[this.lang()] || I18N_DICT.id;
    return dict[key] ?? key;
  }

  syncDocumentThemeAttributes(): void {
    if (!this.isBrowser) return;
    const docEl = document.documentElement;
    docEl.lang = this.lang();
    docEl.setAttribute('data-color-theme', this.colorTheme());
    docEl.classList.toggle('dark', this.isDark());
    docEl.classList.toggle('large-font', this.largeFont());
    docEl.classList.toggle('reduce-motion', this.reduceMotion());
  }

  openSettingsModal(): void {
    this.settingsOpen.set(true);
  }

  closeSettingsModal(): void {
    this.settingsOpen.set(false);
  }

  setLanguage(lang: 'id' | 'en'): void {
    this.lang.set(lang);
    this.syncDocumentThemeAttributes();
  }

  setDarkMode(dark: boolean): void {
    this.isDark.set(dark);
    if (!dark && this.colorTheme() === 'laut') {
      this.colorTheme.set('air');
    }
    this.syncDocumentThemeAttributes();
  }

  setColorTheme(themeKey: ColorTheme): void {
    if (themeKey === 'laut') {
      this.isDark.set(true);
    }
    this.colorTheme.set(themeKey);
    this.syncDocumentThemeAttributes();
  }

  setAutoSlideshow(enabled: boolean): void {
    this.autoSlideshow.set(enabled);
  }

  setLargeFont(enabled: boolean): void {
    this.largeFont.set(enabled);
    this.syncDocumentThemeAttributes();
  }

  setReduceMotion(enabled: boolean): void {
    this.reduceMotion.set(enabled);
    this.syncDocumentThemeAttributes();
  }
}
