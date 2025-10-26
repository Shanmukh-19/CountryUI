import { Component, Input } from '@angular/core';
import { Country } from '../../country.model';
import { DecimalPipe } from '@angular/common';
@Component({
  selector: 'app-country-card',
  imports: [DecimalPipe],
  templateUrl: './country-card.html',
  styleUrl: './country-card.scss',
})
export class CountryCard {
  @Input() country!: Country;
}
