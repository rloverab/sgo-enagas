import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FichaTecnicaTemplateComponent } from './ficha-tecnica-template.component';

describe('FichaTecnicaTemplateComponent', () => {
  let component: FichaTecnicaTemplateComponent;
  let fixture: ComponentFixture<FichaTecnicaTemplateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FichaTecnicaTemplateComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FichaTecnicaTemplateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
