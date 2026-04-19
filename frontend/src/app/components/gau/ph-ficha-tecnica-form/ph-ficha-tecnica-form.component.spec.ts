import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PhFichaTecnicaFormComponent } from './ph-ficha-tecnica-form.component';

describe('PhFichaTecnicaComponent', () => {
  let component: PhFichaTecnicaFormComponent;
  let fixture: ComponentFixture<PhFichaTecnicaFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PhFichaTecnicaFormComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PhFichaTecnicaFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
