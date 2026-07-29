import { Component, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AdminService } from '../../services/admin.service';
import { AdminBlog, AdminModel } from '../../models';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './admin.component.html',
})
export class AdminComponent implements OnInit {
  activeTab = signal<'blog' | 'models'>('blog');

  blogModalOpen = signal(false);
  blogEditId: number | null = null;
  blogForm = this.emptyBlog();

  modelModalOpen = signal(false);
  modelEditId: number | null = null;
  modelForm = this.emptyModel();

  deleteModalOpen = signal(false);
  private deleteType: 'blog' | 'model' = 'blog';
  private deleteId: number | null = null;

  constructor(public admin: AdminService, private router: Router) {}

  ngOnInit() {
    this.admin.loadAll();
  }

  private emptyBlog() {
    return { title: '', author: '', date: '', content: '', headerImage: '', category: 'Blog' };
  }
  private emptyModel() {
    return { provider: '', name: '', desc: '', context: '', inputPrice: '', outputPrice: '', tags: '', date: '' };
  }

  setTab(tab: 'blog' | 'models') { this.activeTab.set(tab); }

  logout() {
    this.admin.logout();
    this.router.navigateByUrl('/');
  }

  openBlogForm() {
    this.blogEditId = null;
    this.blogForm = this.emptyBlog();
    this.blogModalOpen.set(true);
  }
  editBlog(item: AdminBlog) {
    this.blogEditId = item.id;
    this.blogForm = { title: item.title, author: item.author, date: item.date, content: item.content, headerImage: item.headerImage || '', category: item.category || 'Blog' };
    this.blogModalOpen.set(true);
  }
  closeBlogForm() { this.blogModalOpen.set(false); }
  onBlogImage(e: Event) {
    const input = e.target as HTMLInputElement;
    if (!input.files || !input.files[0]) return;
    const reader = new FileReader();
    reader.onload = (ev) => { this.blogForm.headerImage = ev.target?.result as string; };
    reader.readAsDataURL(input.files[0]);
  }
  saveBlog() {
    const obj: AdminBlog = {
      id: this.blogEditId ?? Date.now(),
      title: this.blogForm.title.trim(),
      author: this.blogForm.author.trim(),
      date: this.blogForm.date,
      content: this.blogForm.content.trim(),
      headerImage: this.blogForm.headerImage,
      category: this.blogForm.category,
    };
    this.admin.saveBlog(obj, this.blogEditId);
    this.closeBlogForm();
  }

  openModelForm() {
    this.modelEditId = null;
    this.modelForm = this.emptyModel();
    this.modelModalOpen.set(true);
  }
  editModel(item: AdminModel) {
    this.modelEditId = item.id;
    this.modelForm = { provider: item.provider, name: item.name, desc: item.desc, context: item.context, inputPrice: item.inputPrice, outputPrice: item.outputPrice, tags: item.tags || '', date: item.date || '' };
    this.modelModalOpen.set(true);
  }
  closeModelForm() { this.modelModalOpen.set(false); }
  saveModel() {
    const obj: AdminModel = {
      id: this.modelEditId ?? Date.now(),
      provider: this.modelForm.provider.trim(),
      name: this.modelForm.name.trim(),
      desc: this.modelForm.desc.trim(),
      context: this.modelForm.context.trim(),
      inputPrice: this.modelForm.inputPrice.trim(),
      outputPrice: this.modelForm.outputPrice.trim(),
      tags: this.modelForm.tags.trim(),
      date: this.modelForm.date,
    };
    this.admin.saveModel(obj, this.modelEditId);
    this.closeModelForm();
  }

  askDelete(type: 'blog' | 'model', id: number) {
    this.deleteType = type;
    this.deleteId = id;
    this.deleteModalOpen.set(true);
  }
  cancelDelete() { this.deleteModalOpen.set(false); }
  confirmDelete() {
    if (this.deleteId != null) {
      if (this.deleteType === 'blog') this.admin.deleteBlog(this.deleteId);
      else this.admin.deleteModel(this.deleteId);
    }
    this.deleteModalOpen.set(false);
  }
}
