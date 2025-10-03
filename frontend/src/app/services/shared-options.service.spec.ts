import { TestBed } from '@angular/core/testing';

import { SharedOptionsService } from './shared-options.service';

describe('SharedOptionsService', () => {
  let service: SharedOptionsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SharedOptionsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
