// src/app/services/api.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private baseUrl = 'https://dog-api-chi-two.vercel.app';

  constructor(private http: HttpClient) {}

  getDogs(): Observable<any> {
    return this.http.get(`${this.baseUrl}/dogs`);
  }
}
