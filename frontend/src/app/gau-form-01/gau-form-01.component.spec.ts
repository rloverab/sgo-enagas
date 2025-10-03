import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GauForm01Component } from './gau-form-01.component';

describe('GauForm01Component', () => {
  let component: GauForm01Component;
  let fixture: ComponentFixture<GauForm01Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GauForm01Component]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GauForm01Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
