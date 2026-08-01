import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { LoginRequest } from '../../../models/auth/login-request.interface';
import { Observable } from 'rxjs';
import { LoginResponse } from '../../../models/auth/login-response.interface';

@Injectable({
  providedIn: 'root',
})
export class AuthApiService {
  private http = inject(HttpClient);

  login(body: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>('/auth/login', body);
  }
}
