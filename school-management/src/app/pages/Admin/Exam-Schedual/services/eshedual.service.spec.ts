import { TestBed } from '@angular/core/testing';

import { EShedualService } from './eshedual.service';

describe('EShedualService', () => {
  let service: EShedualService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EShedualService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
