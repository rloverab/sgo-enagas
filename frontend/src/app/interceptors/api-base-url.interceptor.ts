import { HttpInterceptorFn } from '@angular/common/http';
import { environment } from '../../environments/environment';

export const apiBaseUrlInterceptor: HttpInterceptorFn = (req, next) => {
  // Solo inyecta baseURL si la URL es relativa (no empieza con http:// o https://)
  if (!req.url.startsWith('http')) {
    const apiReq = req.clone({
      url: `${environment.apiUrl}${req.url}`,
      // Opcional: forzar JSON si tu FastAPI lo requiere
      setHeaders: { 'Accept': 'application/json' }
    });
    return next(apiReq);
  }
  return next(req);
};
