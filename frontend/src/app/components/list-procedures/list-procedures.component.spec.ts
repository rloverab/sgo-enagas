import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListProceduresComponent } from './list-procedures.component';

describe('ListProceduresComponent', () => {
  let component: ListProceduresComponent;
  let fixture: ComponentFixture<ListProceduresComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListProceduresComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListProceduresComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
