import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PhSolicitudTemplateComponent } from './ph-solicitud-template.component';

describe('PhSolicitudTemplateComponent', () => {
  let component: PhSolicitudTemplateComponent;
  let fixture: ComponentFixture<PhSolicitudTemplateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PhSolicitudTemplateComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PhSolicitudTemplateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
