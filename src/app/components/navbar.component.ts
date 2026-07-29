import { Component, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { UiService } from '../services/ui.service';
import { AdminService } from '../services/admin.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
<nav id="navbar" class="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="flex items-center justify-between h-16">

      <button (click)="go('/')" class="flex items-start gap-2 group">
        <img src="assets/img-1.png" alt="VisioNet AIBridge" class="h-9 w-auto object-contain" />
      </button>

      <div class="hidden md:flex items-center" style="gap: 5rem;">
        <a routerLink="/models" routerLinkActive="active" class="nav-link text-sm text-slate-500 font-medium cursor-pointer">Model</a>
        <a routerLink="/chat" routerLinkActive="active" class="nav-link text-sm text-slate-500 font-medium cursor-pointer">Chat</a>
        <a routerLink="/blog" routerLinkActive="active" class="nav-link text-sm text-slate-500 font-medium cursor-pointer">News &amp; Blogs</a>
        <a routerLink="/docs" routerLinkActive="active" class="nav-link text-sm text-slate-500 font-medium cursor-pointer">Docs</a>
        <button (click)="openAdmin()" class="nav-link text-sm text-slate-500 font-medium">Admin</button>
      </div>

      <div class="flex items-center gap-3">
        <div class="hidden md:flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-full px-3 py-1.5 hover:border-orange-300 transition-colors">
          <svg class="w-3.5 h-3.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
          <span class="text-xs text-slate-400">Search</span>
        </div>
        <button (click)="ui.openSignin()" class="text-sm font-semibold px-4 py-2 rounded-full border border-slate-300 text-slate-600 hover:border-orange-400 hover:text-orange-500 transition-all">
          Sign In
        </button>
        <button (click)="ui.openSignup()" class="btn-orange text-white text-sm font-semibold px-4 py-2 rounded-full">
          Sign Up
        </button>
        <button (click)="toggleMobile()" class="md:hidden p-2 rounded-lg hover:bg-slate-100">
          <svg class="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/></svg>
        </button>
      </div>
    </div>

    @if (mobileOpen()) {
    <div class="md:hidden border-t border-slate-100 py-3 space-y-1">
      <button (click)="goMobile('/models')" class="block w-full text-left px-2 py-2 text-sm text-slate-600 hover:text-orange-500 rounded-lg">Model</button>
      <button (click)="goMobile('/chat')" class="block w-full text-left px-2 py-2 text-sm text-slate-600 hover:text-orange-500 rounded-lg">Chat</button>
      <button (click)="goMobile('/blog')" class="block w-full text-left px-2 py-2 text-sm text-orange-500 font-semibold rounded-lg">News &amp; Blogs</button>
      <button (click)="goMobile('/docs')" class="block w-full text-left px-2 py-2 text-sm text-slate-600 hover:text-orange-500 rounded-lg">Docs</button>
    </div>
    }
  </div>
</nav>
  `,
})
export class NavbarComponent {
  readonly mobileOpen = signal(false);

  constructor(public ui: UiService, private router: Router, private admin: AdminService) {}

  go(path: string) { this.router.navigateByUrl(path); }
  toggleMobile() { this.mobileOpen.update(v => !v); }
  goMobile(path: string) { this.router.navigateByUrl(path); this.mobileOpen.set(false); }

  openAdmin() {
    if (this.admin.loggedIn()) { this.router.navigateByUrl('/admin'); return; }
    this.ui.openAdminLogin();
  }
}
