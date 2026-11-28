import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { ClientAuthService } from '../services/client-auth.service';

export const clientAuthGuard: CanActivateFn = () => {
  const clientAuth = inject(ClientAuthService);
  const router = inject(Router);
  if (clientAuth.isAuthenticated()) return true;
  router.navigate(['/connexion']);
  return false;
};
