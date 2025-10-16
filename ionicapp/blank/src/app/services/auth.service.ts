import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Storage } from '@ionic/storage-angular';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { JwtHelperService } from '@auth0/angular-jwt';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private baseUrl = 'http://localhost:5000/api/auth';
  private jwtHelper = new JwtHelperService();

  constructor(private http: HttpClient, private storage: Storage) {
    this.storage.create();
  }

  signup(userData: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/signup`, userData);
  }

  login(credentials: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/login`, credentials).pipe(
      map((response: any) => {
        this.storage.set('token', response.token);
        return response;
      })
    );
  }

  isAuthenticated(): Promise<boolean> {
    return this.storage.get('token').then(token => {
      if (!token || this.jwtHelper.isTokenExpired(token)) {
        return false;
      }
      return true;
    });
  }

  logout(): Promise<void> {
    return this.storage.remove('token');
  }

  getToken(): Promise<string> {
    return this.storage.get('token');
  }
}
