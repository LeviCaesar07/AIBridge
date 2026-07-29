import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DataService } from '../../services/data.service';
import { FooterComponent } from '../../components/footer.component';
import { ModelPageItem } from '../../models';

interface FilterSection {
  key: string;
  title: string;
  open: boolean;
}

@Component({
  selector: 'app-model',
  standalone: true,
  imports: [FormsModule, FooterComponent],
  templateUrl: './model.component.html',
})
export class ModelComponent {
  readonly PERPAGE = 8;

  currentCat = signal('all');
  currentSort = signal('popular');
  searchTerm = signal('');
  page = signal(1);
  compareActive = signal(false);

  ctxSlider = signal(0);
  priceMin = signal(0);
  priceMax = signal(100);

  categories = [
    { key: 'all', label: 'All', count: null },
    { key: 'text', label: 'Text', count: 342 },
    { key: 'image', label: 'Image', count: 39 },
    { key: 'embeddings', label: 'Embeddings', count: 27 },
    { key: 'audio', label: 'Audio', count: 4 },
    { key: 'rerank', label: 'Rerank', count: 4 },
    { key: 'speech', label: 'Speech', count: 12 },
  ];

  sections = signal<FilterSection[]>([
    { key: 'modalities', title: 'Input Modalities', open: true },
    { key: 'context', title: 'Context length', open: true },
    { key: 'pricing', title: 'Prompt pricing', open: true },
    { key: 'series', title: 'Series', open: false },
    { key: 'categories', title: 'Categories', open: false },
    { key: 'params', title: 'Supported Parameters', open: false },
    { key: 'distillable', title: 'Distillable', open: false },
    { key: 'zdr', title: 'Zero Data Retention', open: false },
  ]);

  modalities = ['text', 'image', 'file', 'audio', 'video'];

  constructor(public data: DataService) {}

  filtered = computed<ModelPageItem[]>(() => {
    const cat = this.currentCat();
    const term = this.searchTerm().toLowerCase().trim();
    let list = this.data.modelPageData().filter(m => {
      const catOk = cat === 'all' || m.category === cat;
      const searchOk = !term ||
        m.name.toLowerCase().includes(term) ||
        m.provider.toLowerCase().includes(term) ||
        m.desc.toLowerCase().includes(term);
      return catOk && searchOk;
    });
    const sort = this.currentSort();
    if (sort === 'newest') list = list.slice().reverse();
    if (sort === 'price-asc') list = list.slice().sort((a, b) => this.priceNum(a.inputPrice) - this.priceNum(b.inputPrice));
    if (sort === 'price-desc') list = list.slice().sort((a, b) => this.priceNum(b.inputPrice) - this.priceNum(a.inputPrice));
    return list;
  });

  totalPages = computed(() => Math.ceil(this.filtered().length / this.PERPAGE));

  visible = computed<ModelPageItem[]>(() => {
    let p = this.page();
    if (p > this.totalPages()) p = 1;
    return this.filtered().slice((p - 1) * this.PERPAGE, p * this.PERPAGE);
  });

  pages = computed(() => Array.from({ length: this.totalPages() }, (_, i) => i + 1));

  private priceNum(p: string): number { return parseFloat(p.replace('$', '')) || 0; }

  setCat(cat: string) { this.currentCat.set(cat); this.page.set(1); }
  onSort(val: string) { this.currentSort.set(val); this.page.set(1); }
  onSearch() { this.page.set(1); }

  goPage(p: number) {
    if (p < 1 || p > this.totalPages()) return;
    this.page.set(p);
    document.getElementById('model-page-grid')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  toggleCompare() { this.compareActive.update(v => !v); }

  toggleSection(key: string) {
    this.sections.update(list => list.map(s => (s.key === key ? { ...s, open: !s.open } : s)));
  }
  isOpen(key: string) { return this.sections().find(s => s.key === key)?.open ?? false; }

  ctxGradient() {
    const pct = this.ctxSlider() + '%';
    return `linear-gradient(to right,#5b21b6 0%,#5b21b6 ${pct},#e2e8f0 ${pct},#e2e8f0 100%)`;
  }

  onPriceInput() {
    if (this.priceMin() > this.priceMax()) this.priceMin.set(this.priceMax());
  }
}
