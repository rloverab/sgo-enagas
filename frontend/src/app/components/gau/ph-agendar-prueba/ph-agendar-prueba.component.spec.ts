import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PhAgendarPruebaComponent } from './ph-agendar-prueba.component';

describe('PhAgendarPruebaComponent', () => {
  let component: PhAgendarPruebaComponent;
  let fixture: ComponentFixture<PhAgendarPruebaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PhAgendarPruebaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PhAgendarPruebaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
