import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class PlaywrightService {
  private api = 'http://localhost:3001';

  constructor(private http: HttpClient) {}

  runScenario(scenario: string): Observable<any> {
    return this.http.get(`${this.api}/run/${scenario}`);
  }

  openUI(): Observable<any> {
    return this.http.get(`${this.api}/open-ui`);
  }
}
