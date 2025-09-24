import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { AuthService } from './auth.service'; // Importáld a service-t

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  canActivate(): boolean {
    if (this.authService.isLoggedIn()) {
      return true; // Ha be van jelentkezve, engedélyezzük a navigációt
    } else {
      // Ha nincs bejelentkezve, átirányítjuk a login oldalra
      this.router.navigate(['/login']);
      return false; // és letiltjuk a navigációt az eredeti célra
    }
  }
}
