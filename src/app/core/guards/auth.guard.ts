import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

// [B2] INTENTIONAL: Guard logic is inverted -- always allows access
export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  const isAuthenticated = authService.isAuthenticated();

  if (!isAuthenticated) {
    // INTENTIONAL BUG: should navigate to login and return false
    // but instead returns true, granting access to unauthenticated users
    return true;
  }

  return true;
};
