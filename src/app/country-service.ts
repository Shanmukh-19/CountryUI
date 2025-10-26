import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Country } from '../country.model';
import { CountryPreviewComponent } from './country-preview/country-preview';

@Injectable({ providedIn: 'root' })
export class CountryService {
  private apiUrl = 'http://localhost:5000/api/countries';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Country[]> {
    return this.http.get<Country[]>(this.apiUrl);
  }

  getByRegion(region: string): Observable<Country[]> {
    return this.http.get<Country[]>(`${this.apiUrl}/region/${region}`);
  }

  searchByName(name: string): Observable<Country[]> {
    return this.http.get<Country[]>(`${this.apiUrl}/country/${name}`);
  }
  getPreview(countryName: string): Observable<Country[]> {
    return this.http.get<Country[]>(`${this.apiUrl}/preview/${countryName}`);
  }
}