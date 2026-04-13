import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PhFichaTecnicaComponent } from './ph-ficha-tecnica.component';

describe('PhFichaTecnicaComponent', () => {
  let component: PhFichaTecnicaComponent;
  let fixture: ComponentFixture<PhFichaTecnicaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PhFichaTecnicaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PhFichaTecnicaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
