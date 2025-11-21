import { TestBed } from '@angular/core/testing';

import { FlowEngineService } from './flow-engine.service';

describe('FlowEngineService', () => {
  let service: FlowEngineService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FlowEngineService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
