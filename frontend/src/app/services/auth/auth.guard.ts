// src/app/auth.guard.ts
import { CanActivateFn } from '@angular/router';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from './auth.service';

export const canActivate: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isLoggedIn()) {
    return true;
  }

  // Opcional: guardar la URL solicitada para redirigir después del login
  if (state.url && state.url !== '/login') {
    localStorage.setItem('redirectUrl', state.url);
  }

  return router.parseUrl('/login');
};

export const redirectToDashboardIfLoggedIn: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);
  return authService.isLoggedIn() ? router.parseUrl('/dashboard') : router.parseUrl('/login');
};