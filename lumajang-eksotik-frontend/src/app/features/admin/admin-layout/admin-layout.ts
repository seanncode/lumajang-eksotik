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
    { nama: 'Dashboard', ikon: '▦', url: '/admin/dashboard', exact: true },
    { nama: 'Destinasi', ikon: '📍', url: '/admin/destinasi', exact: false },
    { nama: 'Panduan', ikon: '📖', url: '/admin/panduan', exact: false },
  ];
  segera = ['Artikel', 'Penginapan', 'Ulasan', 'Pengguna'];

  logout() {
    if (!confirm('Yakin ingin keluar dari panel admin?')) return;
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
