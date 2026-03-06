import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ShakeRequest, ShakeResponse, ResponseSetInfo } from './types';

@Injectable({ providedIn: 'root' })
export class EightBallService {
  private readonly baseUrl = '/api';

  constructor(private http: HttpClient) {}

  getSets(): Observable<ResponseSetInfo[]> {
    return this.http.get<ResponseSetInfo[]>(`${this.baseUrl}/sets`);
  }

  shake(request: ShakeRequest): Observable<ShakeResponse> {
    return this.http.post<ShakeResponse>(`${this.baseUrl}/shake`, request);
  }
}
