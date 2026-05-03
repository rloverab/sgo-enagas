import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PhEvaluarSolicitudComponent } from './ph-evaluar-solicitud.component';

describe('PhEvaluarSolicitudComponent', () => {
  let component: PhEvaluarSolicitudComponent;
  let fixture: ComponentFixture<PhEvaluarSolicitudComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PhEvaluarSolicitudComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PhEvaluarSolicitudComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
