import { HttpErrorResponse, HttpHandlerFn, HttpInterceptorFn, HttpRequest } from "@angular/common/http";
import { inject } from "@angular/core";
import { BehaviorSubject, catchError, from, switchMap, throwError } from "rxjs";
import { AuthService } from "../services/auth/auth.service";

let isRefreshing = false;

export const authInterceptor: HttpInterceptorFn = (req, next) => {
    const authService = inject(AuthService)

    const token = localStorage.getItem('accessToken');

    if (token && !req.url.includes('/auth/login') && !req.url.includes('/auth/refresh')) {
        req = addToken(req, token)
    }

    return next(req).pipe(
        catchError((error: HttpErrorResponse) => {
            if (error.status === 401 && !req.url.includes('/auth/refresh')) {
                return handle401Error(req, next, authService);
            }

            return throwError(() => error);
        })
    )
}

function addToken(request: HttpRequest<any>, token: string): HttpRequest<any> {
  return request.clone({
    setHeaders: {
      Authorization: `Bearer ${token}`
    }
  });
}

function handle401Error(
  request: HttpRequest<any>, 
  next: HttpHandlerFn, 
  authService: AuthService
) {
  isRefreshing = true;

  // Llamamos al servicio de refresh (que devuelve una Promesa)
  // Convertimos la Promesa a Observable con 'from()' para usar pipe
  return from(authService.refreshToken()).pipe(
    switchMap((newToken) => {
      // ✅ ÉXITO: El token se renovó
      isRefreshing = false;
      
      // Reintentamos la petición ORIGINAL con el NUEVO token
      const retryRequest = addToken(request, newToken);
      return next(retryRequest);
    }),
    catchError((err) => {
      // ❌ FALLO: No se pudo renovar (ej. refresh expirado)
      isRefreshing = false;
      
      // El servicio ya debería haber hecho logout, pero aseguramos lanzar el error
      // para que la UI sepa que falló (opcional, dependiendo de tu UX)
      return throwError(() => err);
    })
  );
}

// export const authInterceptor: HttpInterceptorFn = (req, next) => {
//     const token = localStorage.getItem('accessToken');

//     if (token) {
//         const authReq = req.clone({
//             setHeaders: {
//                 Authorization: `Bearer ${token}`
//             }
//         });
//         return next(authReq)
//     }

//     return next(req)
// }