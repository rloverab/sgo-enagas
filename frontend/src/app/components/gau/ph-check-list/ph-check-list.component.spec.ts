import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PhCheckListComponent } from './ph-check-list.component';

describe('PhCheckListComponent', () => {
  let component: PhCheckListComponent;
  let fixture: ComponentFixture<PhCheckListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PhCheckListComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PhCheckListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
