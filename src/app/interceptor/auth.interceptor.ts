import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor
} from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  constructor() {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    // 1. Token lekérése a localStorage-ból
    const token = localStorage.getItem('jwt_token');

    // 2. Ha van token, klónozzuk a kérést és hozzáadjuk a fejlécet
    if (token) {
      const clonedRequest = request.clone({
        headers: request.headers.set('Authorization', `Bearer ${token}`)
      });
      // 3. A módosított kérést küldjük tovább
      return next.handle(clonedRequest);
    }

    // Ha nincs token, az eredeti kérést küldjük tovább
    return next.handle(request);
  }
}
