import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-region-filter',
  imports: [CommonModule],
  templateUrl: './region-filter.html',
  styleUrl: './region-filter.scss',
})
export class RegionFilter {
    regions = ['Africa', 'Americas', 'Asia', 'Europe', 'Oceania'];
  @Output() filter = new EventEmitter<string>();

  onSelect(event: Event) {
  const value = (event.target as HTMLSelectElement).value;
  this.filter.emit(value);
}
}
