import { Injectable, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Model, Article, ModelPageItem } from '../models';
import { API_BASE } from '../api.config';

@Injectable({ providedIn: 'root' })
export class DataService {
  private http = inject(HttpClient);

  readonly modelCards = signal<Model[]>([]);
  readonly modelPageData = signal<ModelPageItem[]>([]);
  readonly articles = signal<Article[]>([]);

  readonly loaded = signal(false);

  readonly modelsBase = computed<Model[]>(() => this.modelCards().slice(0, 6));
  readonly modelsMore = computed<Model[]>(() => this.modelCards().slice(6));

  constructor() {
    this.loadAll();
  }

  loadAll(): void {
    this.http.get<Model[]>(`${API_BASE}/models/cards`).subscribe({
      next: (d) => this.modelCards.set(d),
      error: () => this.modelCards.set([]),
    });

    this.http.get<ModelPageItem[]>(`${API_BASE}/models`).subscribe({
      next: (d) => this.modelPageData.set(d),
      error: () => this.modelPageData.set([]),
    });

    this.http.get<Article[]>(`${API_BASE}/blogs`).subscribe({
      next: (d) => {
        this.articles.set(d);
        this.loaded.set(true);
      },
      error: () => this.loaded.set(true),
    });
  }

  refreshArticles(): void {
    this.http.get<Article[]>(`${API_BASE}/blogs`).subscribe({
      next: (d) => this.articles.set(d),
    });
  }
}
