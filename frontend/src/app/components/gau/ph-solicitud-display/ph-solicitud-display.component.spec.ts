import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PhSolicitudDisplayComponent } from './ph-solicitud-display.component';

describe('PhSolicitudDisplayComponent', () => {
  let component: PhSolicitudDisplayComponent;
  let fixture: ComponentFixture<PhSolicitudDisplayComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PhSolicitudDisplayComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PhSolicitudDisplayComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
