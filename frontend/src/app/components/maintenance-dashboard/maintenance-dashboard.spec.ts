import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MaintenanceDashboard } from './maintenance-dashboard';

describe('MaintenanceDashboard', () => {
  let component: MaintenanceDashboard;
  let fixture: ComponentFixture<MaintenanceDashboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MaintenanceDashboard],
    }).compileComponents();

    fixture = TestBed.createComponent(MaintenanceDashboard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
