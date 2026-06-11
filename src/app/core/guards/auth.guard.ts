import { CanActivateFn } from '@angular/router';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  const token = sessionStorage.getItem('token');

  if (token) {
    return true;
  }

  router.navigate(['/login']);

  return false;
};
