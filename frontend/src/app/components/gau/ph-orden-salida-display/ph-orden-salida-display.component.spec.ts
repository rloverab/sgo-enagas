import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PhOrdenSalidaDisplayComponent } from './ph-orden-salida-display.component';

describe('PhOrdenSalidaDisplayComponent', () => {
  let component: PhOrdenSalidaDisplayComponent;
  let fixture: ComponentFixture<PhOrdenSalidaDisplayComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PhOrdenSalidaDisplayComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PhOrdenSalidaDisplayComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
