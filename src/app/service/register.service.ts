import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { LoginRequest } from '../model/login-request';


@Injectable({
  providedIn: 'root'
})
export class RegisterService {

  apiUrl = 'http://localhost:8080/garden/register';

  constructor(private http: HttpClient) {  }

  doRegister(request: LoginRequest):Observable<String> {
      return this.http.post<String>(this.apiUrl, request);
    }
}
