import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PhContactarComponent } from './ph-contactar.component';

describe('PhContactarComponent', () => {
  let component: PhContactarComponent;
  let fixture: ComponentFixture<PhContactarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PhContactarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PhContactarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
