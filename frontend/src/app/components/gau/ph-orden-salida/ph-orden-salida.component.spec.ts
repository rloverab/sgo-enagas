import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PhOrdenSalidaComponent } from './ph-orden-salida.component';

describe('PhOrdenSalidaComponent', () => {
  let component: PhOrdenSalidaComponent;
  let fixture: ComponentFixture<PhOrdenSalidaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PhOrdenSalidaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PhOrdenSalidaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
