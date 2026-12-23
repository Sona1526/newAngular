import { TestBed } from '@angular/core/testing';

import { HotelSortService } from './hotel-sort.service';

describe('HotelSortService', () => {
  let service: HotelSortService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(HotelSortService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
