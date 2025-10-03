import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GoForm01Component } from './go-form-01.component';

describe('GoInspEstGnvComponent', () => {
  let component: GoForm01Component;
  let fixture: ComponentFixture<GoForm01Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GoForm01Component]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GoForm01Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
