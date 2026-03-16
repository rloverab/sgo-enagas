import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GestionLogisticaComponent } from './gestion-logistica.component';

describe('GestionLogisticaComponent', () => {
  let component: GestionLogisticaComponent;
  let fixture: ComponentFixture<GestionLogisticaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GestionLogisticaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GestionLogisticaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
