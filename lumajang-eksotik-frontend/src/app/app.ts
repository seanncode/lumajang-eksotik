import { Component, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs/operators';
import { Navbar } from './shared/navbar/navbar';
import { Footer } from './shared/footer/footer';
import { DetailModal } from './shared/detail-modal/detail-modal';
import { SettingsModal } from './shared/settings-modal/settings-modal';
import { ThemeService } from './services/theme';
import { ToastContainer } from './shared/toast-container';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Navbar, Footer, DetailModal, SettingsModal, ToastContainer],
  templateUrl: './app.html',
})
export class App {
  private router = inject(Router);
  private theme = inject(ThemeService);

  isAdminOrLogin = signal<boolean>(false);

  constructor() {
    this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe((e) => {
        const url = e.urlAfterRedirects;
        this.isAdminOrLogin.set(url.startsWith('/admin') || url.startsWith('/login'));
        window.scrollTo({ top: 0, behavior: this.theme.reduceMotion() ? 'auto' : 'smooth' });
      });
  }
}
