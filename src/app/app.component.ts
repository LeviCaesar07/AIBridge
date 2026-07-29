import { Component, HostListener } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar.component';
import { GlobalModalsComponent } from './components/global-modals.component';
import { UiService } from './services/ui.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, GlobalModalsComponent],
  template: `
    <app-navbar></app-navbar>
    <router-outlet></router-outlet>
    <app-global-modals></app-global-modals>
  `,
})
export class AppComponent {
  constructor(private ui: UiService) {}

  @HostListener('document:keydown.escape')
  onEscape() {
    this.ui.handleEscape();
  }
}
