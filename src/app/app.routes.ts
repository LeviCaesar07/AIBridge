import { Routes } from '@angular/router';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AdminService } from './services/admin.service';

const adminGuard = () => {
  const admin = inject(AdminService);
  const router = inject(Router);
  return admin.loggedIn() ? true : router.createUrlTree(['/']);
};

export const routes: Routes = [
  { path: '', loadComponent: () => import('./views/home/home.component').then(m => m.HomeComponent) },
  { path: 'blog', loadComponent: () => import('./views/blog/blog.component').then(m => m.BlogComponent) },
  { path: 'models', loadComponent: () => import('./views/model/model.component').then(m => m.ModelComponent) },
  { path: 'docs', loadComponent: () => import('./views/docs/docs.component').then(m => m.DocsComponent) },
  { path: 'chat', loadComponent: () => import('./views/chat/chat.component').then(m => m.ChatComponent) },
  { path: 'admin', canActivate: [adminGuard], loadComponent: () => import('./views/admin/admin.component').then(m => m.AdminComponent) },
  { path: '**', redirectTo: '' },
];
