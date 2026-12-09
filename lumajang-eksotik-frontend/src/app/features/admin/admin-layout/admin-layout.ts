import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './admin-layout.html',
})
export class AdminLayout {
  private auth = inject(AuthService);
  private router = inject(Router);

  menu = [
    { nama: 'Dashboard', url: '/admin', ikon: '▦', exact: true },
    { nama: 'Destinasi', url: '/admin/destinasi', ikon: '📍', exact: false },
    { nama: 'Panduan', url: '/admin/panduan', ikon: '📖', exact: false },
    { nama: 'Artikel', url: '/admin/artikel', ikon: '📰', exact: false },
    // { nama: 'Pengguna', url: '/admin/pengguna', ikon: '👤', exact: false },
  ];

  segera = ['Penginapan', 'Ulasan', 'Pengguna'];

  logout() {
    if (!confirm('Yakin ingin keluar dari panel admin?')) return;
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
