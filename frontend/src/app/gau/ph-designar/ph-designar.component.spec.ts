import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PhDesignarComponent } from './ph-designar.component';

describe('PhDesignarComponent', () => {
  let component: PhDesignarComponent;
  let fixture: ComponentFixture<PhDesignarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PhDesignarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PhDesignarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
