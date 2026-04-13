import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DevPlaygroundComponent } from './dev-playground.component';

describe('DevPlaygroundComponent', () => {
  let component: DevPlaygroundComponent;
  let fixture: ComponentFixture<DevPlaygroundComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DevPlaygroundComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DevPlaygroundComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
