import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PhSolicitudComponent } from './ph-solicitud.component';

describe('PhSolicitudComponent', () => {
  let component: PhSolicitudComponent;
  let fixture: ComponentFixture<PhSolicitudComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PhSolicitudComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PhSolicitudComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
