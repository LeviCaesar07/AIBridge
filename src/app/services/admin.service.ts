import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, map, of } from 'rxjs';
import { AdminBlog, AdminModel } from '../models';
import { API_BASE, TOKEN_KEY } from '../api.config';

interface LoginResult {
  token: string;
  username: string;
  expiresAt: string;
}

@Injectable({ providedIn: 'root' })
export class AdminService {
  private http = inject(HttpClient);

  readonly loggedIn = signal(!!localStorage.getItem(TOKEN_KEY));
  readonly blogData = signal<AdminBlog[]>([]);
  readonly modelData = signal<AdminModel[]>([]);

  constructor() {
    if (this.loggedIn()) this.loadAll();
  }

  login(user: string, pass: string): Observable<boolean> {
    return this.http
      .post<LoginResult>(`${API_BASE}/auth/login`, { username: user, password: pass })
      .pipe(
        map((res) => {
          localStorage.setItem(TOKEN_KEY, res.token);
          this.loggedIn.set(true);
          this.loadAll();
          return true;
        }),
        catchError(() => of(false))
      );
  }

  logout() {
    localStorage.removeItem(TOKEN_KEY);
    this.loggedIn.set(false);
    this.blogData.set([]);
    this.modelData.set([]);
  }

  loadAll() {
    this.loadBlogs();
    this.loadModels();
  }

  loadBlogs() {
    this.http.get<AdminBlog[]>(`${API_BASE}/admin/blogs`).subscribe({
      next: (d) => this.blogData.set(d),
    });
  }

  loadModels() {
    this.http.get<AdminModel[]>(`${API_BASE}/admin/models`).subscribe({
      next: (d) => this.modelData.set(d),
    });
  }

  saveBlog(item: AdminBlog, editId: number | null) {
    const dto = {
      title: item.title,
      author: item.author,
      date: item.date,
      content: item.content,
      headerImage: item.headerImage,
      category: item.category,
    };
    const req = editId != null
      ? this.http.put(`${API_BASE}/admin/blogs/${editId}`, dto)
      : this.http.post(`${API_BASE}/admin/blogs`, dto);
    req.subscribe({ next: () => this.loadBlogs() });
  }

  deleteBlog(id: number) {
    this.http.delete(`${API_BASE}/admin/blogs/${id}`).subscribe({ next: () => this.loadBlogs() });
  }

  saveModel(item: AdminModel, editId: number | null) {
    const dto = {
      provider: item.provider,
      name: item.name,
      desc: item.desc,
      context: item.context,
      inputPrice: item.inputPrice,
      outputPrice: item.outputPrice,
      tags: item.tags,
      date: item.date,
    };
    const req = editId != null
      ? this.http.put(`${API_BASE}/admin/models/${editId}`, dto)
      : this.http.post(`${API_BASE}/admin/models`, dto);
    req.subscribe({ next: () => this.loadModels() });
  }

  deleteModel(id: number) {
    this.http.delete(`${API_BASE}/admin/models/${id}`).subscribe({ next: () => this.loadModels() });
  }
}
