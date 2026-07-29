import { HttpInterceptorFn } from '@angular/common/http';
import { API_BASE, TOKEN_KEY } from '../api.config';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = localStorage.getItem(TOKEN_KEY);
  const isAdminCall = req.url.startsWith(`${API_BASE}/admin`);

  if (token && isAdminCall) {
    req = req.clone({ setHeaders: { Authorization: `Bearer ${token}` } });
  }
  return next(req);
};
