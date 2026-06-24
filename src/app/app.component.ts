import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <nav class="top-nav">
      <div class="nav-inner">
        <span class="nav-brand">HR Forms</span>
        <div class="nav-links">
          <a routerLink="/form3" routerLinkActive="active">International Remote</a>
          <!-- add more links here as you add forms -->
        </div>
      </div>
    </nav>
    <router-outlet />
  `,
  styles: [`
    .top-nav {
      background: #0f172a;
      padding: 0 24px;
      position: sticky;
      top: 0;
      z-index: 100;
      border-bottom: 1px solid rgba(255,255,255,.08);
    }
    .nav-inner {
      max-width: 780px;
      margin: 0 auto;
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 52px;
    }
    .nav-brand {
      font-size: 14px;
      font-weight: 700;
      color: #fff;
      letter-spacing: -.01em;
      font-family: system-ui, sans-serif;
    }
    .nav-links { display: flex; gap: 4px; }
    .nav-links a {
      font-size: 13px;
      font-weight: 500;
      color: rgba(255,255,255,.55);
      text-decoration: none;
      padding: 6px 12px;
      border-radius: 6px;
      transition: color .15s, background .15s;
      font-family: system-ui, sans-serif;
    }
    .nav-links a:hover { color: #fff; background: rgba(255,255,255,.08); }
    .nav-links a.active { color: #fff; background: rgba(255,255,255,.12); }
  `]
})
export class AppComponent {}
