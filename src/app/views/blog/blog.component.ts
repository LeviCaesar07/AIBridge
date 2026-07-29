import { Component, signal } from '@angular/core';
import { DataService } from '../../services/data.service';
import { UiService } from '../../services/ui.service';
import { FooterComponent } from '../../components/footer.component';

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [FooterComponent],
  templateUrl: './blog.component.html',
})
export class BlogComponent {
  activeTab = signal<'blog' | 'news'>('blog');

  constructor(public data: DataService, public ui: UiService) {}

  switchTab(tab: 'blog' | 'news') { this.activeTab.set(tab); }
}
