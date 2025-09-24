import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
private loggedIn = false; // Kezdetben nincs bejelentkezve

  // Ellenőrzi, hogy a felhasználó be van-e jelentkezve
  isLoggedIn(): boolean {
    // Egy valódi alkalmazásban itt ellenőriznél egy tokent (pl. localStorage-ből)
    return this.loggedIn;
  }

  // Bejelentkezési logika
  login(): void {
    // Sikeres bejelentkezés után...
    this.loggedIn = true;
  }

  // Kijelentkezési logika
  logout(): void {
    this.loggedIn = false;
  }
}
