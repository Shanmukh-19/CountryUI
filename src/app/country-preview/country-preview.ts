import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Country } from '../../country.model';
@Component({
  selector: 'app-country-preview',
  imports: [CommonModule],
  standalone: true,
  templateUrl: './country-preview.html',
  styleUrl: './country-preview.scss',
})
export class CountryPreviewComponent {
  @Input() preview!: Country;
}
