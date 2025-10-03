import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GauPh00SolicitudComponent } from './gau-ph-00-solicitud.component';

describe('GauPh00SolicitudComponent', () => {
  let component: GauPh00SolicitudComponent;
  let fixture: ComponentFixture<GauPh00SolicitudComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GauPh00SolicitudComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GauPh00SolicitudComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
