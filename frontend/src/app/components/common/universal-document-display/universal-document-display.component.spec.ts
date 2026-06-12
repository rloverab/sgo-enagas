import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UniversalDocumentDisplayComponent } from './universal-document-display.component';

describe('UniversalDocumentDisplayComponent', () => {
  let component: UniversalDocumentDisplayComponent;
  let fixture: ComponentFixture<UniversalDocumentDisplayComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UniversalDocumentDisplayComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UniversalDocumentDisplayComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
