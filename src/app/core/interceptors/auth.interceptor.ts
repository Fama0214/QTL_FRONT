import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { ClientAuthService } from '../services/client-auth.service';

/**
 * Deux espaces d'authentification cohabitent dans la même application :
 * - le personnel (Administrateur/Gérant/Vendeur), jeton "qtl_token"
 * - les clients de la boutique en ligne, jeton "qtl_client_token"
 * On choisit le bon jeton selon le préfixe de l'URL appelée.
 */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);
  const clientAuth = inject(ClientAuthService);
  const router = inject(Router);

  const isBoutiqueRequest = req.url.includes('/boutique/') || req.url.includes('/client/');
  const token = isBoutiqueRequest ? clientAuth.getToken() : auth.getToken();

  const authReq = token
    ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } })
    : req;

  return next(authReq).pipe(
    catchError((err) => {
      if (err.status === 401) {
        if (isBoutiqueRequest) {
          localStorage.removeItem('qtl_client_token');
          localStorage.removeItem('qtl_client');
          router.navigate(['/connexion']);
        } else {
          localStorage.removeItem('qtl_token');
          localStorage.removeItem('qtl_user');
          router.navigate(['/admin/login']);
        }
      }
      return throwError(() => err);
    })
  );
};
