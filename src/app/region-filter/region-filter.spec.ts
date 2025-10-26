import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegionFilter } from './region-filter';

describe('RegionFilter', () => {
  let component: RegionFilter;
  let fixture: ComponentFixture<RegionFilter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegionFilter]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RegionFilter);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
