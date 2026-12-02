import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ThemeService } from '../../services/theme';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {
  theme = inject(ThemeService);
  mobileMenuOpen = signal<boolean>(false);

  toggleMobileMenu(forceState?: boolean): void {
    this.mobileMenuOpen.update((v) => (typeof forceState === 'boolean' ? forceState : !v));
  }
}
