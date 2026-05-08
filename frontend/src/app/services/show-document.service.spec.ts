import { TestBed } from '@angular/core/testing';

import { ShowDocumentService } from './show-document.service';

describe('ShowDocumentService', () => {
  let service: ShowDocumentService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ShowDocumentService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
