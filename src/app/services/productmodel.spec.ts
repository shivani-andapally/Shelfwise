import { TestBed } from '@angular/core/testing';

import { Productmodel } from './productmodel';

describe('Productmodel', () => {
  let service: Productmodel;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Productmodel);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
