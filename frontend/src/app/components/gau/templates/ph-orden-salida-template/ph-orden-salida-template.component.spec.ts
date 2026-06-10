import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PhOrdenSalidaTemplateComponent } from './ph-orden-salida-template.component';

describe('PhOrdenSalidaTemplateComponent', () => {
  let component: PhOrdenSalidaTemplateComponent;
  let fixture: ComponentFixture<PhOrdenSalidaTemplateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PhOrdenSalidaTemplateComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PhOrdenSalidaTemplateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
