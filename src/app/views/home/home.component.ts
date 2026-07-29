import { Component, effect, signal } from '@angular/core';
import { Router } from '@angular/router';
import { NgStyle } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataService } from '../../services/data.service';
import { UiService } from '../../services/ui.service';
import { FooterComponent } from '../../components/footer.component';
import { Model } from '../../models';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [NgStyle, FormsModule, FooterComponent],
  templateUrl: './home.component.html',
})
export class HomeComponent {
  displayModels = signal<Model[]>([]);
  loading = signal(false);
  searchTerm = '';
  searchFocused = signal(false);
  private searchActive = signal(false);

  constructor(public data: DataService, public ui: UiService, private router: Router) {
    effect(() => {
      const base = this.data.modelsBase();
      if (!this.searchActive()) this.displayModels.set([...base]);
    }, { allowSignalWrites: true });
  }

  exploreModels() {
    const q = this.searchTerm.toLowerCase().trim();
    this.loading.set(true);
    setTimeout(() => {
      this.loading.set(false);
      this.searchActive.set(!!q);
      const pool = [...this.data.modelsBase(), ...this.data.modelsMore()];
      const filtered = q
        ? pool.filter(m => m.name.toLowerCase().includes(q) || m.desc.toLowerCase().includes(q) || m.provider.toLowerCase().includes(q))
        : [...this.data.modelsBase()];
      this.displayModels.set(filtered);
      document.getElementById('models-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 750);
  }

  goModels() { this.router.navigateByUrl('/models'); }
  goDocs() { this.router.navigateByUrl('/docs'); }
}
