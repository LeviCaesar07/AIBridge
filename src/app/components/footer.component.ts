import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { UiService } from '../services/ui.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
<footer class="footer-orange" [class.py-12]="variant !== 'model'" [class.mt-10]="variant === 'model'">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" [class.py-12]="variant === 'model'">
    <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
      <div class="col-span-2 md:col-span-1">
        <div [class.mb-3]="variant !== 'model'" [class.mb-4]="variant === 'model'">
          <img src="assets/img-4.png" alt="VisioNet AIBridge" class="h-12 w-auto object-contain" />
        </div>
        @if (variant === 'model') {
          <p class="text-orange-100 text-xs leading-relaxed mb-4">One gateway to discover and integrate every AI model for your enterprise.</p>
        } @else {
          <p class="text-orange-100 text-xs leading-relaxed">One gateway to the entire global AI ecosystem, built for enterprise teams. A VisioNet product.</p>
        }
      </div>
      <div>
        <h4 class="text-white font-bold text-sm mb-4">Product</h4>
        <ul class="space-y-2.5">
          @if (variant === 'model') {
            <li><button (click)="go('/models')" class="text-orange-100 text-xs hover:text-white">Model Directory</button></li>
            <li><a href="javascript:void(0)" class="text-orange-100 text-xs hover:text-white">Documentation</a></li>
            <li><a href="javascript:void(0)" class="text-orange-100 text-xs hover:text-white">API Reference</a></li>
            <li><button (click)="go('/docs')" class="text-orange-100 text-xs hover:text-white">Docs</button></li>
          } @else {
            <li><button (click)="goModels()" class="text-orange-100 text-xs hover:text-white transition-colors">Model Directory</button></li>
            <li><button (click)="ui.showNotification('Opening API Docs…','Full reference at docs.visionet.ai')" class="text-orange-100 text-xs hover:text-white transition-colors">API Docs</button></li>
            <li><button (click)="go('/docs')" class="text-orange-100 text-xs hover:text-white transition-colors">Docs</button></li>
          }
        </ul>
      </div>
      <div>
        <h4 class="text-white font-bold text-sm mb-4">Company</h4>
        <ul class="space-y-2.5">
          <li><a href="javascript:void(0)" class="text-orange-100 text-xs hover:text-white transition-colors">About VisioNet</a></li>
          <li><a href="javascript:void(0)" class="text-orange-100 text-xs hover:text-white transition-colors">Careers</a></li>
          <li><button (click)="go('/blog')" class="text-orange-100 text-xs hover:text-white transition-colors">Blog</button></li>
          <li><a href="javascript:void(0)" class="text-orange-100 text-xs hover:text-white transition-colors">Contact</a></li>
        </ul>
      </div>
      <div>
        <h4 class="text-white font-bold text-sm mb-4">Legal</h4>
        <ul class="space-y-2.5">
          <li><a href="javascript:void(0)" class="text-orange-100 text-xs hover:text-white transition-colors">Terms of Service</a></li>
          <li><a href="javascript:void(0)" class="text-orange-100 text-xs hover:text-white transition-colors">Privacy Policy</a></li>
          <li><a href="javascript:void(0)" class="text-orange-100 text-xs hover:text-white transition-colors">System Status</a></li>
        </ul>
      </div>
    </div>
    @if (variant === 'model') {
      <div class="mt-10 pt-6 border-t border-orange-400/40 text-center text-orange-100 text-xs">
        &copy; 2026 VisioNet AIBridge. All rights reserved.
      </div>
    }
  </div>
</footer>
  `,
})
export class FooterComponent {
  @Input() variant: 'home' | 'model' = 'home';

  constructor(public ui: UiService, private router: Router) {}

  go(path: string) { this.router.navigateByUrl(path); }
  goModels() {
    this.router.navigate(['/'], { fragment: 'models-section' }).then(() => {
      setTimeout(() => document.getElementById('models-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 120);
    });
  }
}
