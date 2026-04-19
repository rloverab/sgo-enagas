import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PhFichaTecnicaDisplayComponent } from './ph-ficha-tecnica-display.component';

describe('PhFichaTecnicaDisplayComponent', () => {
  let component: PhFichaTecnicaDisplayComponent;
  let fixture: ComponentFixture<PhFichaTecnicaDisplayComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PhFichaTecnicaDisplayComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PhFichaTecnicaDisplayComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
