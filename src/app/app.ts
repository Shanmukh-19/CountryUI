import { Component, signal } from '@angular/core';
import { HttpClientModule } from '@angular/common/http';
import { RouterOutlet } from '@angular/router';
import { Country } from '../country.model';
import { CountryService } from './country-service';
import { CommonModule } from '@angular/common';
import { SearchBar } from './search-bar/search-bar';
import { CountryCard } from './country-card/country-card';
import { RegionFilter } from './region-filter/region-filter';
import { CountryPreviewComponent  } from './country-preview/country-preview';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule, SearchBar,
    RegionFilter,
    CountryCard,
    CountryPreviewComponent,
    HttpClientModule
],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  countries: Country[] = [];
  filteredCountries: Country[] = [];
  selectedCountry?: Country;
  selectedPreview: Country | null = null;

  constructor(private countryService: CountryService) {}

  ngOnInit() {
    this.countryService.getAll().subscribe(data => {
      this.countries = data;
      this.filteredCountries = data;
    });
  }

  onSearch(term: string) {
    this.countryService.searchByName(term).subscribe(data => {
      this.filteredCountries = data;
    });
  }

  onFilter(region: string) {
    this.countryService.getByRegion(region).subscribe(data => {
      this.filteredCountries = data;
    });
  }


  loadPreview(name: string) {
    this.countryService.getPreview(name).subscribe({
      next: data => this.selectedPreview = data[0], // ✅ data[0] is a Country
      error: err => console.error('Preview fetch failed:', err)
    });
  }
}